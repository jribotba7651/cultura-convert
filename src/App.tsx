import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { LanguageProvider } from "./contexts/LanguageContext";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";
import { SecurityProvider } from "./components/SecurityProvider";
import { ShoppingCart } from "./components/store/ShoppingCart";
import { useAnalytics } from "./hooks/useAnalytics";
import Index from "./pages/Index";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Store from "./pages/Store";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import Services from "./pages/Services";
import Consulting from "./pages/Consulting";
import Projects from "./pages/Projects";
import MyOrders from "./pages/MyOrders";
import AdminOrders from "./pages/AdminOrders";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminBlog from "./pages/AdminBlog";
import AdminBlogMigration from "./pages/AdminBlogMigration";
import AdminNewsletter from "./pages/AdminNewsletter";
import AdminResources from "./pages/AdminResources";
import AdminInventory from "./pages/AdminInventory";
import NotFound from "./pages/NotFound";
import ResourceDownload from "./pages/ResourceDownload";
import TicTacToeSupport from "./pages/TicTacToeSupport";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import MultiConvertPrivacy from "./pages/MultiConvertPrivacy";
import DigitlyPrivacy from "./pages/DigitlyPrivacy";
import DigitlyTerms from "./pages/DigitlyTerms";
import ProfessionalProfile from "./pages/ProfessionalProfile";
import AboutUs from "./pages/AboutUs";
import BookProduct from "./pages/BookProduct";
import TestComponent from "./components/TestComponent";
import SPARecovery from "./components/SPARecovery";

const queryClient = new QueryClient();

const CanonicalPathGuard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const { pathname, search, hash } = location;
    const lower = pathname.toLowerCase();
    const noTrailing = lower !== "/" && lower.endsWith("/") ? lower.slice(0, -1) : lower;
    if (pathname !== noTrailing) {
      navigate({ pathname: noTrailing, search, hash }, { replace: true });
    }
  }, [location, navigate]);

  return null;
};

const AppContent = () => {
  // Track page views for analytics
  useAnalytics();
  const { pathname } = useLocation();
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const canonicalAliases: Record<string, string> = {
    "/about-us": "/nosotros",
    "/projects": "/proyectos",
  };
  const canonicalPath = canonicalAliases[normalizedPath] || normalizedPath.replace(/^\/book\//, "/libro/");
  const canonicalUrl = `https://www.jibaroenlaluna.com${canonicalPath}`;
  
  return (
    <>
      <Helmet>
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
      </Helmet>
      <ShoppingCart />
      <SPARecovery />
      <CanonicalPathGuard />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/libro/:slug" element={<BookProduct />} />
        <Route path="/book/:slug" element={<BookProduct />} /> {/* Redirects to /libro/:slug in component */}
        <Route path="/nosotros" element={<AboutUs />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/professional-profile" element={<ProfessionalProfile />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/store" element={<Store />} />
        <Route path="/store/product/:id" element={<ProductDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/consulting" element={<Consulting />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/tic-tac-toe-support" element={<TicTacToeSupport />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy-en" element={<Navigate to="/privacy-policy?lang=en" replace />} />
          <Route path="/privacy-policy-es" element={<Navigate to="/privacy-policy?lang=es" replace />} />
          <Route path="/multiconvert-privacy-policy" element={<MultiConvertPrivacy />} />
          <Route path="/digitly-privacy-policy" element={<DigitlyPrivacy />} />
          <Route path="/digitly-privacy-policy-en" element={<Navigate to="/digitly-privacy-policy?lang=en" replace />} />
          <Route path="/digitly-privacy-policy-es" element={<Navigate to="/digitly-privacy-policy?lang=es" replace />} />
          <Route path="/digitly-terms" element={<DigitlyTerms />} />
          <Route path="/digitly-terms-en" element={<Navigate to="/digitly-terms?lang=en" replace />} />
          <Route path="/digitly-terms-es" element={<Navigate to="/digitly-terms?lang=es" replace />} />
        <Route path="/recursos/:slug" element={<ResourceDownload />} />
        <Route path="/resources/:slug" element={<ResourceDownload />} />
        <Route path="/share/resource/:slug" element={<ResourceDownload />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation/:orderId" element={<OrderConfirmation />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/cambiar-password" element={<Navigate to="/reset-password" replace />} />
        <Route path="/mis-pedidos" element={<MyOrders />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/blog" element={<AdminBlog />} />
            <Route path="/admin/blog/migration" element={<AdminBlogMigration />} />
            <Route path="/admin/newsletter" element={<AdminNewsletter />} />
            <Route path="/admin/resources" element={<AdminResources />} />
            <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/test" element={<TestComponent />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => {
  console.log('App component rendering...');
  
  try {
    return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <SecurityProvider>
            <CartProvider>
              <QueryClientProvider client={queryClient}>
                <TooltipProvider>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                  <AppContent />
                </BrowserRouter>
                </TooltipProvider>
              </QueryClientProvider>
            </CartProvider>
          </SecurityProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
    );
  } catch (error) {
    console.error('CRITICAL ERROR in App component:', error);
    throw error;
  }
};

export default App;
