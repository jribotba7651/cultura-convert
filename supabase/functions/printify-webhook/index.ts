import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const rawBody = await req.text();

    // Authenticate webhook caller via Printify HMAC signature or internal secret
    const webhookSecret = Deno.env.get('PRINTIFY_WEBHOOK_SECRET');
    const cronSecret = Deno.env.get('CRON_SECRET');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const pfySig = req.headers.get('x-pfy-signature') || '';
    const reqCronSecret = req.headers.get('x-cron-secret') || '';
    const authHeader = req.headers.get('authorization') || '';
    const bearerToken = authHeader.replace(/^Bearer\s+/i, '');

    let authorized = false;
    if (webhookSecret && pfySig) {
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(webhookSecret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const sigBytes = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(rawBody));
      const expectedHex = Array.from(new Uint8Array(sigBytes))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      const providedHex = pfySig.replace(/^sha256=/i, '').toLowerCase();
      authorized = providedHex.length === expectedHex.length && providedHex === expectedHex;
    } else if ((cronSecret && reqCronSecret === cronSecret) || (serviceRoleKey && bearerToken === serviceRoleKey)) {
      authorized = true;
    }

    if (!authorized) {
      return new Response(JSON.stringify({ error: 'Unauthorized webhook request', success: false }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 401,
      });
    }

    console.log('Received authenticated Printify webhook');
    const body = JSON.parse(rawBody);
    

    const { event, data } = body;

    switch (event) {
      case 'product:updated':
      case 'product:publish-started':
      case 'product:publish-succeeded':
        console.log(`Processing ${event} for product ID: ${data?.id}`);
        
        // Trigger a product sync for the specific product or full sync
        const { data: syncResult, error: syncError } = await supabase.functions.invoke('sync-printify-products');
        
        if (syncError) {
          console.error('Failed to trigger sync after webhook:', syncError);
        } else {
          console.log('Successfully triggered sync after webhook:', syncResult);
        }
        break;

      case 'product:deleted':
        console.log(`Product deleted: ${data?.id}`);
        
        // Deactivate the product in our database
        if (data?.id && /^[a-zA-Z0-9]+$/.test(String(data.id))) {
          // Only check Printify for products that actually exist in our catalog
          const { data: existingProduct } = await supabase
            .from('products')
            .select('id')
            .eq('printify_product_id', String(data.id))
            .maybeSingle();
          if (!existingProduct) {
            console.log('Ignoring delete event for unknown product ID');
            break;
          }
          // Do not trust the caller: confirm with Printify that the product is really gone.
          const token = Deno.env.get('PRINTIFY_API_TOKEN') ?? Deno.env.get('PRINTIFY_API_KEY');
          const shopId = Deno.env.get('PRINTIFY_SHOP_ID');
          if (!token || !shopId) { console.error('Printify credentials missing; skipping'); break; }
          const check = await fetch(`https://api.printify.com/v1/shops/${shopId}/products/${data.id}.json`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (check.status !== 404) { console.warn('Product still exists in Printify; ignoring delete event'); break; }
          const { error: deactivateError } = await supabase
            .from('products')
            .update({ is_active: false })
            .eq('printify_product_id', data.id);
          
          if (deactivateError) {
            console.error('Failed to deactivate deleted product:', deactivateError);
          } else {
            console.log('Successfully deactivated deleted product');
          }
        }
        break;

      default:
        console.log(`Unhandled webhook event: ${event}`);
    }

    return new Response(
      JSON.stringify({ success: true, event, processed: true }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error: any) {
    console.error('Error processing Printify webhook:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        success: false 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
};

serve(handler);