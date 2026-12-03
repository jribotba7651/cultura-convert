import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export type ProjectTypeValue =
  | "ios_app"
  | "website"
  | "automation_ai"
  | "local_news"
  | "other";

interface IdeaContactFormProps {
  language: "es" | "en";
  preselectedType?: ProjectTypeValue;
  preselectedSource?: string;
}

const PROJECT_TYPES: { value: ProjectTypeValue; es: string; en: string }[] = [
  { value: "ios_app", es: "App de iOS", en: "iOS app" },
  { value: "website", es: "Sitio web", en: "Website" },
  { value: "automation_ai", es: "Automatización o IA", en: "Automation or AI" },
  { value: "local_news", es: "Noticias locales para mi comunidad", en: "Local news for my community" },
  { value: "other", es: "Otro", en: "Other" },
];

const BUDGET_OPTIONS = [
  { value: "under_1000", es: "Menos de $1,000", en: "Under $1,000" },
  { value: "1000_5000", es: "$1,000 a $5,000", en: "$1,000 to $5,000" },
  { value: "5000_15000", es: "$5,000 a $15,000", en: "$5,000 to $15,000" },
  { value: "over_15000", es: "Más de $15,000", en: "Over $15,000" },
  { value: "not_sure", es: "Todavía no estoy seguro", en: "Not sure yet" },
];

const TIMELINE_OPTIONS = [
  { value: "asap", es: "Lo antes posible", en: "As soon as possible" },
  { value: "1_3_months", es: "1 a 3 meses", en: "1 to 3 months" },
  { value: "later", es: "Más adelante", en: "Later" },
  { value: "exploring", es: "Solo explorando", en: "Just exploring" },
];

const formSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  projectType: z.string().max(100).optional(),
  message: z.string().trim().min(1).max(2000),
  budget: z.string().max(100).optional(),
  timeline: z.string().max(100).optional(),
  source: z.string().trim().max(200).optional(),
});

export const IdeaContactForm = ({
  language,
  preselectedType,
  preselectedSource,
}: IdeaContactFormProps) => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<string>(preselectedType ?? "");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [source, setSource] = useState(preselectedSource ?? "");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedType) {
      setProjectType(preselectedType);
      setSubmitted(false);
    }
  }, [preselectedType]);

  useEffect(() => {
    if (preselectedSource) {
      setSource(preselectedSource);
      setSubmitted(false);
    }
  }, [preselectedSource]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) {
      return;
    }

    const parsed = formSchema.safeParse({
      name,
      email,
      projectType: projectType || undefined,
      message,
      budget: budget || undefined,
      timeline: timeline || undefined,
      source: source || undefined,
    });

    if (!parsed.success) {
      toast({
        variant: "destructive",
        title: language === "es" ? "Revisa los campos" : "Check your entries",
        description:
          language === "es"
            ? "Completa tu nombre, un correo válido y un mensaje de hasta 2000 caracteres."
            : "Please enter your name, a valid email, and a message up to 2000 characters.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("submit-contact-inquiry", {
        body: {
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          project_type: parsed.data.projectType,
          budget: parsed.data.budget,
          timeline: parsed.data.timeline,
          source: parsed.data.source,
          page: "/proyectos",
          website: honeypot,
        },
      });

      if (error) {
        throw error;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setProjectType("");
      setMessage("");
      setBudget("");
      setTimeline("");
      setSource("");
    } catch (err) {
      console.error("Failed to submit idea form:", err);
      toast({
        variant: "destructive",
        title: language === "es" ? "No se pudo enviar" : "Could not send message",
        description:
          language === "es"
            ? "Intenta de nuevo en unos minutos."
            : "Please try again in a few minutes.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="idea" className="py-16 px-4 bg-muted/40 border-t border-border">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            {language === "es" ? "¿Tienes una idea? Hagámosla" : "Got an idea? Let's build it"}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            {language === "es"
              ? "Cuéntanos qué quieres construir y te respondemos con próximos pasos claros."
              : "Tell us what you want to build and we will reply with clear next steps."}
          </p>
        </div>

        {submitted ? (
          <div
            role="status"
            className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-3"
          >
            <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <h3 className="text-xl font-semibold text-foreground">
              {language === "es" ? "Recibimos tu idea" : "We received your idea"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {language === "es"
                ? "Gracias por escribirnos. Revisaremos los detalles y te contactaremos pronto."
                : "Thanks for reaching out. We will review the details and get back to you soon."}
            </p>
            <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
              {language === "es" ? "Enviar otra idea" : "Send another idea"}
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border bg-card p-6 sm:p-8 shadow-sm space-y-5"
          >
            {/* Hidden honeypot field */}
            <div className="hidden" aria-hidden="true">
              <Label htmlFor="idea-website">Website</Label>
              <Input
                id="idea-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="idea-name">
                  {language === "es" ? "Nombre *" : "Name *"}
                </Label>
                <Input
                  id="idea-name"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === "es" ? "Tu nombre" : "Your name"}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="idea-email">
                  {language === "es" ? "Correo electrónico *" : "Email *"}
                </Label>
                <Input
                  id="idea-email"
                  type="email"
                  required
                  maxLength={255}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="idea-type">
                  {language === "es" ? "Tipo de proyecto" : "Project type"}
                </Label>
                <Select value={projectType} onValueChange={setProjectType}>
                  <SelectTrigger id="idea-type">
                    <SelectValue
                      placeholder={language === "es" ? "Selecciona uno" : "Select one"}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_TYPES.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="idea-budget">
                  {language === "es" ? "Presupuesto" : "Budget"}
                </Label>
                <Select value={budget} onValueChange={setBudget}>
                  <SelectTrigger id="idea-budget">
                    <SelectValue
                      placeholder={language === "es" ? "Selecciona uno" : "Select one"}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGET_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="idea-timeline">
                  {language === "es" ? "Plazo" : "Timeline"}
                </Label>
                <Select value={timeline} onValueChange={setTimeline}>
                  <SelectTrigger id="idea-timeline">
                    <SelectValue
                      placeholder={language === "es" ? "Selecciona uno" : "Select one"}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="idea-message">
                  {language === "es" ? "Mensaje *" : "Message *"}
                </Label>
                <span className="text-xs text-muted-foreground">{message.length}/2000</span>
              </div>
              <Textarea
                id="idea-message"
                required
                maxLength={2000}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  language === "es"
                    ? "Cuéntanos sobre tu idea, tu comunidad o el problema que quieres resolver."
                    : "Tell us about your idea, your community, or the problem you want to solve."
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idea-source">
                {language === "es"
                  ? "¿Cómo nos conociste? (opcional)"
                  : "How did you hear about us? (optional)"}
              </Label>
              <Input
                id="idea-source"
                maxLength={200}
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder={
                  language === "es"
                    ? "Irvine Chronicle, App Store, un amigo..."
                    : "Irvine Chronicle, App Store, a friend..."
                }
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
              <p className="text-xs text-muted-foreground">
                {language === "es" ? "Usamos tus datos solo para responderte. Lee nuestra " : "We only use your details to reply. Read our "}
                <Link to="/privacy-policy" className="underline hover:text-primary">
                  {language === "es" ? "política de privacidad" : "privacy policy"}
                </Link>
                .
              </p>

              <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {language === "es" ? "Enviando..." : "Sending..."}
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    {language === "es" ? "Enviar idea" : "Send idea"}
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};