/**
 * send-cancellation-email Edge Function
 * 
 * Processes pending cancellation emails from email_queue table.
 * Protected by CRON_SECRET header - intended to be called by pg_cron.
 * 
 * Required secrets:
 * - RESEND_API_KEY: Resend API key for sending emails
 * - ORDERS_FROM_EMAIL: Verified sender email (e.g., "Store <orders@domain.com>")
 * - CRON_SECRET: Secret to authenticate cron job requests
 * 
 * Deploy with: supabase functions deploy send-cancellation-email --no-verify-jwt
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
};

const MAX_ATTEMPTS = 3;

const escapeHtml = (val: unknown): string =>
  String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

interface CancellationEmailPayload {
  order_id: string;
  order_short_id: string;
  customer_name: string;
  total_amount_cents: number;
  currency: string;
  refund_applied: boolean;
  stripe_refund_id?: string;
  cancel_reason?: string;
}

interface EmailQueueRecord {
  id: string;
  email_type: string;
  recipient_email: string;
  subject: string;
  payload: CancellationEmailPayload;
  attempts: number;
}

const formatAmount = (cents: number, currency: string): string => {
  const amount = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);
};

const getEmailFooter = (): string => {
  const siteUrl = "https://escritorespuertorricodiaspora.com";
  const privacyUrl = `${siteUrl}/privacy-policy`;
  const contactEmail = "contact@escritorespuertorricodiaspora.com";

  return `
    <hr style="border: none; border-top: 1px solid #eee; margin: 32px 0;">
    
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 0;">
          <p style="color: #999; font-size: 12px; margin: 16px 0 8px 0;">
            <strong>Escritores Puerto Rico Diáspora</strong><br>
            <a href="mailto:${contactEmail}" style="color: #999; text-decoration: none;">${contactEmail}</a>
          </p>
          <p style="color: #999; font-size: 11px; margin: 16px 0 0 0;">
            <a href="${privacyUrl}" style="color: #999; text-decoration: underline;">Privacy Policy / Política de privacidad</a>
          </p>
        </td>
      </tr>
    </table>
  `;
};

const getCancellationEmailHtml = (data: CancellationEmailPayload, recipientEmail: string): string => {
  const formattedTotal = formatAmount(data.total_amount_cents, data.currency);
  const safeCustomerName = escapeHtml(data.customer_name);
  const safeOrderShortId = escapeHtml(data.order_short_id);
  const safeRefundId = data.stripe_refund_id ? escapeHtml(data.stripe_refund_id) : "";
  
  const refundSection = data.refund_applied
    ? `
      <div style="background: #ecfdf5; border: 1px solid #10b981; border-radius: 8px; padding: 16px; margin: 24px 0;">
        <h3 style="color: #059669; margin: 0 0 8px 0; font-size: 16px;">✓ Refund Initiated / Reembolso Iniciado</h3>
        <p style="color: #065f46; margin: 0; font-size: 14px;">
          <strong>EN:</strong> A full refund of ${formattedTotal} has been initiated. Please allow 5-10 business days for the refund to appear on your original payment method.<br><br>
          <strong>ES:</strong> Se ha iniciado un reembolso completo de ${formattedTotal}. Por favor espere de 5 a 10 días hábiles para que el reembolso aparezca en su método de pago original.
        </p>
        ${safeRefundId ? `<p style="color: #6b7280; font-size: 12px; margin: 12px 0 0 0;">Refund ID: ${safeRefundId}</p>` : ""}
      </div>
    `
    : "";

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      
      <div style="background: #fef2f2; border: 1px solid #ef4444; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
        <h1 style="color: #dc2626; margin: 0; font-size: 20px;">
          Order Cancelled / Orden Cancelada
        </h1>
      </div>
      
      <p style="font-size: 16px;">
        <strong>EN:</strong> Hello ${safeCustomerName}, your order has been cancelled.<br><br>
        <strong>ES:</strong> Hola ${safeCustomerName}, tu orden ha sido cancelada.
      </p>
      
      <div style="background: #f9fafb; border-radius: 8px; padding: 16px; margin: 24px 0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Order ID / ID de Orden:</td>
            <td style="padding: 8px 0; font-weight: bold; font-size: 14px; text-align: right;">#${safeOrderShortId}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Total:</td>
            <td style="padding: 8px 0; font-weight: bold; font-size: 14px; text-align: right;">${formattedTotal}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Status / Estado:</td>
            <td style="padding: 8px 0; font-size: 14px; text-align: right;">
              <span style="background: #fee2e2; color: #dc2626; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 500;">
                Cancelled / Cancelada
              </span>
            </td>
          </tr>
        </table>
      </div>
      
      ${refundSection}
      
      <p style="color: #6b7280; font-size: 14px;">
        <strong>EN:</strong> If you have any questions about this cancellation, please contact us.<br><br>
        <strong>ES:</strong> Si tienes alguna pregunta sobre esta cancelación, por favor contáctanos.
      </p>
      
      ${getEmailFooter()}
    </body>
    </html>
  `;
};

/**
 * Send email using Resend REST API (no SDK dependency)
 */
async function sendEmailViaResend(
  apiKey: string,
  from: string,
  to: string,
  subject: string,
  html: string
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || data.error || `HTTP ${response.status}`,
      };
    }

    return { success: true, id: data.id };
  } catch (error: any) {
    return { success: false, error: error.message || "Network error" };
  }
}

Deno.serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Security: Validate cron secret header
  const cronSecret = Deno.env.get("CRON_SECRET");
  const requestSecret = req.headers.get("x-cron-secret");

  if (!cronSecret) {
    console.error("[send-cancellation-email] CRON_SECRET not configured");
    return new Response(
      JSON.stringify({ error: "Server misconfiguration" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  if (!requestSecret || requestSecret !== cronSecret) {
    console.warn("[send-cancellation-email] Unauthorized request - invalid or missing x-cron-secret");
    return new Response(
      JSON.stringify({ error: "Forbidden" }),
      { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    // Load required environment variables
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const ordersFromEmail = Deno.env.get("ORDERS_FROM_EMAIL");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!resendApiKey) {
      throw new Error("Missing RESEND_API_KEY");
    }
    if (!ordersFromEmail) {
      throw new Error("Missing ORDERS_FROM_EMAIL");
    }
    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase configuration");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Fetch pending cancellation emails
    const { data: pendingEmails, error: fetchError } = await supabase
      .from("email_queue")
      .select("id, email_type, recipient_email, subject, payload, attempts")
      .in("email_type", ["order_cancelled", "order_refunded"])
      .eq("status", "pending")
      .lte("scheduled_for", new Date().toISOString())
      .limit(50);

    if (fetchError) {
      console.error("[send-cancellation-email] Error fetching pending emails:", fetchError);
      throw fetchError;
    }

    const pendingCount = pendingEmails?.length || 0;
    console.log(`[send-cancellation-email] Found ${pendingCount} pending cancellation emails`);

    if (pendingCount === 0) {
      return new Response(
        JSON.stringify({ success: true, processed: 0, sent: 0, failed: 0 }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let sent = 0;
    let failed = 0;

    for (const emailRecord of pendingEmails || []) {
      const record = emailRecord as EmailQueueRecord;
      const newAttempts = (record.attempts || 0) + 1;
      
      try {
        // Validate required fields
        if (!record.recipient_email || !record.payload) {
          console.error(`[send-cancellation-email] Invalid email data for record ${record.id}`);
          await supabase
            .from("email_queue")
            .update({
              status: "failed",
              error_message: "Missing recipient_email or payload",
              attempts: newAttempts,
            })
            .eq("id", record.id);
          failed++;
          continue;
        }

        const payload = record.payload as CancellationEmailPayload;
        const emailHtml = getCancellationEmailHtml(payload, record.recipient_email);

        console.log(`[send-cancellation-email] Sending record ${record.id} (attempt ${newAttempts})`);

        // Send email via Resend REST API
        const result = await sendEmailViaResend(
          resendApiKey,
          ordersFromEmail,
          record.recipient_email,
          record.subject,
          emailHtml
        );

        if (result.success) {
          console.log(`[send-cancellation-email] Email sent successfully: id=${result.id}`);

          // Update status to sent, keep payload for audit
          await supabase
            .from("email_queue")
            .update({
              status: "sent",
              sent_at: new Date().toISOString(),
              attempts: newAttempts,
              error_message: null,
            })
            .eq("id", record.id);

          sent++;
        } else {
          throw new Error(result.error || "Unknown Resend error");
        }

      } catch (emailError: any) {
        console.error(`[send-cancellation-email] Error sending email for record ${record.id} (attempt ${newAttempts}):`, emailError);

        // Determine status based on attempt count
        const newStatus = newAttempts >= MAX_ATTEMPTS ? "failed" : "pending";

        await supabase
          .from("email_queue")
          .update({
            status: newStatus,
            error_message: emailError.message || "Unknown error",
            attempts: newAttempts,
          })
          .eq("id", record.id);

        if (newStatus === "failed") {
          failed++;
        }
        // If still pending, it will be retried on next cron run
      }
    }

    console.log(`[send-cancellation-email] Complete: processed=${pendingCount}, sent=${sent}, failed=${failed}`);

    return new Response(
      JSON.stringify({
        success: true,
        processed: pendingCount,
        sent,
        failed,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: any) {
    console.error("[send-cancellation-email] Error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
