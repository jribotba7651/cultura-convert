import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const escapeHtml = (str: string) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
     .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

interface ContactInquiryRequest {
  name: string;
  email: string;
  message: string;
  project_type?: string;
  budget?: string;
  timeline?: string;
  source?: string;
  page?: string;
  website?: string;
}

const cleanOptional = (value: unknown, maxLen: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const body: ContactInquiryRequest = await req.json();
    const { name, email, message, website } = body;

    // Reject honeypot submissions
    if (typeof website === "string" && website.trim().length > 0) {
      return new Response(
        JSON.stringify({ error: "Invalid submission" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate required fields
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate field lengths
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedMessage = message.trim();

    if (trimmedName.length > 120 || normalizedEmail.length > 255 || trimmedMessage.length > 2000) {
      return new Response(
        JSON.stringify({ error: "Input exceeds maximum allowed length" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const projectType = cleanOptional(body.project_type, 100);
    const budget = cleanOptional(body.budget, 100);
    const timeline = cleanOptional(body.timeline, 100);
    const source = cleanOptional(body.source, 200);
    const page = cleanOptional(body.page, 100);

    // Simple rate limiting: max 5 submissions per email per hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count: recentCount, error: rateError } = await supabaseClient
      .from("contact_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("email", normalizedEmail)
      .gte("created_at", oneHourAgo);

    if (!rateError && typeof recentCount === "number" && recentCount >= 5) {
      return new Response(
        JSON.stringify({ error: "Too many submissions. Please try again later." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Insert inquiry into database
    const extendedPayload: Record<string, string | null> = {
      name: trimmedName,
      email: normalizedEmail,
      message: trimmedMessage,
    };
    if (projectType !== null) extendedPayload.project_type = projectType;
    if (budget !== null) extendedPayload.budget = budget;
    if (timeline !== null) extendedPayload.timeline = timeline;
    if (source !== null) extendedPayload.source = source;
    if (page !== null) extendedPayload.page = page;

    let { error: dbError } = await supabaseClient
      .from("contact_inquiries")
      .insert(extendedPayload);

    // Fallback to core columns if optional columns are not migrated yet
    if (dbError && Object.keys(extendedPayload).length > 3) {
      console.warn("Extended insert failed, falling back to core columns:", dbError.message);
      const fallback = await supabaseClient
        .from("contact_inquiries")
        .insert({
          name: trimmedName,
          email: normalizedEmail,
          message: trimmedMessage,
        });
      dbError = fallback.error;
    }

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save inquiry" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Send confirmation email to user
    const safeName = escapeHtml(name);
    const safeMessage = escapeHtml(message);
    const safeEmail = escapeHtml(email);
    await resend.emails.send({
      from: "Jíbaro en la Luna <onboarding@resend.dev>",
      to: [email],
      subject: "Recibimos tu consulta - Jíbaro en la Luna Consulting",
      html: `
        <h1>¡Gracias por contactarnos, ${safeName}!</h1>
        <p>Hemos recibido tu consulta y te responderemos en breve.</p>
        
        <div style="margin: 20px 0; padding: 15px; background-color: #f3f4f6; border-radius: 8px;">
          <p><strong>Tu mensaje:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        </div>

        <p>Normalmente respondemos dentro de 24-48 horas hábiles.</p>
        
        <p>Saludos,<br><strong>Juan C. Ribot</strong><br>Jíbaro en la Luna Consulting</p>
      `,
    });

    // Send notification email to admin
    const adminEmail = Deno.env.get("ADMIN_EMAIL");
    if (adminEmail) {
      const extraRows = [
        projectType ? `<p><strong>Tipo de proyecto:</strong> ${escapeHtml(projectType)}</p>` : "",
        budget ? `<p><strong>Presupuesto:</strong> ${escapeHtml(budget)}</p>` : "",
        timeline ? `<p><strong>Plazo:</strong> ${escapeHtml(timeline)}</p>` : "",
        source ? `<p><strong>Origen:</strong> ${escapeHtml(source)}</p>` : "",
        page ? `<p><strong>Página:</strong> ${escapeHtml(page)}</p>` : "",
      ].join("");

      await resend.emails.send({
        from: "Jíbaro en la Luna <onboarding@resend.dev>",
        to: [adminEmail],
        subject: `Nueva consulta de ${trimmedName.replace(/[\r\n]/g, ' ')}`,
        html: `
          <h2>Nueva consulta</h2>
          <p><strong>Nombre:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          ${extraRows}
          <p><strong>Mensaje:</strong></p>
          <p style="white-space: pre-wrap; background-color: #f3f4f6; padding: 15px; border-radius: 8px;">${safeMessage}</p>
        `,
      });
    }

    return new Response(
      JSON.stringify({ success: true, message: "Inquiry submitted successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in submit-contact-inquiry function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
