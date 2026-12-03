-- 1. Scope all admin policies that call has_role() to authenticated role
ALTER POLICY "Admins can view events" ON public.analytics_events TO authenticated;
ALTER POLICY "Admins can delete blog posts" ON public.blog_posts TO authenticated;
ALTER POLICY "Admins can insert blog posts" ON public.blog_posts TO authenticated;
ALTER POLICY "Admins can update blog posts" ON public.blog_posts TO authenticated;
ALTER POLICY "Admins can view all blog posts" ON public.blog_posts TO authenticated;
ALTER POLICY "Admins can view waitlist" ON public.book_waitlist TO authenticated;
ALTER POLICY "Admins can delete consulting leads" ON public.consulting_leads TO authenticated;
ALTER POLICY "Admins can update consulting leads" ON public.consulting_leads TO authenticated;
ALTER POLICY "Admins can view all consulting leads" ON public.consulting_leads TO authenticated;
ALTER POLICY "Admins can view consulting resources" ON public.consulting_resources TO authenticated;
ALTER POLICY "Admins can delete contact inquiries" ON public.contact_inquiries TO authenticated;
ALTER POLICY "Admins can view all contact inquiries" ON public.contact_inquiries TO authenticated;
ALTER POLICY "Admins can view email queue" ON public.email_queue TO authenticated;
ALTER POLICY "Admins can delete newsletter subscriptions" ON public.newsletter_subscriptions TO authenticated;
ALTER POLICY "Admins can update newsletter subscriptions" ON public.newsletter_subscriptions TO authenticated;
ALTER POLICY "Admins can view all newsletter subscriptions" ON public.newsletter_subscriptions TO authenticated;
ALTER POLICY "Admins can delete blog images" ON storage.objects TO authenticated;
ALTER POLICY "Admins can update blog images" ON storage.objects TO authenticated;
ALTER POLICY "Admins can upload blog images" ON storage.objects TO authenticated;
ALTER POLICY "Admins can view all order items" ON public.order_items TO authenticated;
ALTER POLICY "Only admins can delete orders" ON public.orders TO authenticated;
ALTER POLICY "Only service role and admins can update orders" ON public.orders TO authenticated;
ALTER POLICY "Admins can view all product data" ON public.products TO authenticated;
ALTER POLICY "Admins can delete roles" ON public.user_roles TO authenticated;
ALTER POLICY "Admins can insert roles" ON public.user_roles TO authenticated;
ALTER POLICY "Admins can update roles" ON public.user_roles TO authenticated;

-- 2. Bind has_role() to auth.uid() for non-service-role callers to prevent user enumeration
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT CASE
    WHEN current_setting('role', true) = 'service_role' OR _user_id = auth.uid() THEN
      EXISTS (
        SELECT 1
        FROM public.user_roles
        WHERE user_id = _user_id
          AND role = _role
      )
    ELSE false
  END
$$;

-- 3. Revoke EXECUTE from public and anon; grant only to authenticated and service_role
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;