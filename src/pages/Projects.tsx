import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  ArrowDown,
  Newspaper,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { Helmet } from "react-helmet";
import {
  labProjects,
  type LabProject,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetailDialog } from "@/components/projects/ProjectDetailDialog";
import { IdeaContactForm, type ProjectTypeValue } from "@/components/projects/IdeaContactForm";

interface GitHubRepo {
  stargazers_count: number;
  forks_count: number;
}

type CategoryFilter = "all" | ProjectCategory;
type StatusFilter = "all" | ProjectStatus;

const VALID_CATEGORIES: CategoryFilter[] = ["all", "apps", "news", "books", "tarot", "tools"];
const VALID_STATUSES: StatusFilter[] = ["all", "live", "in_review", "coming_soon"];

const CATEGORY_CHIPS: { value: CategoryFilter; es: string; en: string }[] = [
  { value: "all", es: "Todos", en: "All" },
  { value: "apps", es: "Apps", en: "Apps" },
  { value: "news", es: "Noticias", en: "News" },
  { value: "books", es: "Libros", en: "Books" },
  { value: "tarot", es: "Tarot", en: "Tarot" },
  { value: "tools", es: "Herramientas", en: "Tools" },
];

const STATUS_SEGMENTS: { value: StatusFilter; es: string; en: string }[] = [
  { value: "all", es: "Todos", en: "All" },
  { value: "live", es: "En vivo", en: "Live" },
  { value: "in_review", es: "En revisión", en: "In review" },
  { value: "coming_soon", es: "Próximamente", en: "Coming soon" },
];

const useAnimatedCounter = (target: number) => {
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || target === 0) {
      setCount(target);
      return;
    }
    let current = 0;
    setCount(0);
    const stepTime = Math.max(30, Math.floor(450 / Math.max(target, 1)));
    const timer = window.setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= target) {
        window.clearInterval(timer);
      }
    }, stepTime);
    return () => window.clearInterval(timer);
  }, [target]);

  return count;
};

const Projects = () => {
  const { language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [repoData, setRepoData] = useState<Record<string, GitHubRepo>>({});
  const [selectedProject, setSelectedProject] = useState<LabProject | null>(null);
  const [preselectedType, setPreselectedType] = useState<ProjectTypeValue | undefined>(undefined);
  const [preselectedSource, setPreselectedSource] = useState<string | undefined>(undefined);

  const rawCat = searchParams.get("cat") as CategoryFilter | null;
  const rawStatus = searchParams.get("status") as StatusFilter | null;
  const activeCategory: CategoryFilter =
    rawCat && VALID_CATEGORIES.includes(rawCat) ? rawCat : "all";
  const activeStatus: StatusFilter =
    rawStatus && VALID_STATUSES.includes(rawStatus) ? rawStatus : "all";

  const updateFilter = (nextCat: CategoryFilter, nextStatus: StatusFilter) => {
    const params = new URLSearchParams(searchParams);
    if (nextCat === "all") params.delete("cat");
    else params.set("cat", nextCat);
    if (nextStatus === "all") params.delete("status");
    else params.set("status", nextStatus);
    setSearchParams(params, { replace: true });
  };

  const sortedProjects = useMemo(
    () => [...labProjects].sort((a, b) => a.order - b.order),
    []
  );

  const counts = useMemo(
    () => ({
      live: sortedProjects.filter((p) => p.status === "live").length,
      inReview: sortedProjects.filter((p) => p.status === "in_review").length,
      comingSoon: sortedProjects.filter((p) => p.status === "coming_soon").length,
    }),
    [sortedProjects]
  );

  const liveCounter = useAnimatedCounter(counts.live);
  const inReviewCounter = useAnimatedCounter(counts.inReview);
  const comingSoonCounter = useAnimatedCounter(counts.comingSoon);

  const filteredProjects = useMemo(
    () =>
      sortedProjects.filter((project) => {
        if (activeCategory !== "all" && project.category !== activeCategory) return false;
        if (activeStatus !== "all" && project.status !== activeStatus) return false;
        return true;
      }),
    [sortedProjects, activeCategory, activeStatus]
  );

  const featuredProjects = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects]
  );
  const gridProjects = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects]
  );
  const freeTools = useMemo(
    () => sortedProjects.filter((p) => p.category === "tools"),
    [sortedProjects]
  );

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const promises = freeTools.map(async (project) => {
          if (!project.repo) return null;
          const response = await fetch(`https://api.github.com/repos/${project.repo}`);
          if (response.ok) {
            const rawData = await response.json();
            return {
              [project.id]: {
                stargazers_count: Math.max(0, Number(rawData.stargazers_count) || 0),
                forks_count: Math.max(0, Number(rawData.forks_count) || 0),
              },
            };
          }
          return null;
        });
        const results = await Promise.all(promises);
        const data = results.reduce<Record<string, GitHubRepo>>(
          (acc, curr) => (curr ? { ...acc, ...curr } : acc),
          {}
        );
        setRepoData(data);
      } catch (error) {
        console.error("Error fetching GitHub data:", error);
      }
    };

    fetchGitHubData();
  }, [freeTools]);

  const scrollToIdea = (type?: ProjectTypeValue, sourceLabel?: string) => {
    if (type) setPreselectedType(type);
    if (sourceLabel) setPreselectedSource(sourceLabel);
    const el = document.getElementById("idea");
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  };

  const itemListJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name:
        language === "es"
          ? "Laboratorio Jíbaro en la Luna"
          : "Jíbaro en la Luna Lab",
      itemListElement: sortedProjects.map((project, index) => {
        const url = project.primaryCta.url.startsWith("http")
          ? project.primaryCta.url
          : project.primaryCta.url.startsWith("#")
            ? `https://jibaroenlaluna.com/proyectos${project.primaryCta.url}`
            : `https://jibaroenlaluna.com${project.primaryCta.url}`;
        return {
          "@type": "ListItem",
          position: index + 1,
          name: project.name[language],
          url,
        };
      }),
    }),
    [language, sortedProjects]
  );

  return (
    <>
      <Helmet>
        <title>
          {language === "es"
            ? "Proyectos | Laboratorio Jíbaro en la Luna"
            : "Projects | Jíbaro en la Luna Lab"}
        </title>
        <meta
          name="description"
          content={
            language === "es"
              ? "Explora las apps, diarios de noticias locales, libros, tarot y herramientas gratuitas creadas en el Laboratorio Jíbaro en la Luna."
              : "Explore the apps, local news sites, books, tarot deck, and free tools created at Jíbaro en la Luna Lab."
          }
        />
        <link rel="canonical" href="https://www.jibaroenlaluna.com/proyectos" />
        <script type="application/ld+json">{JSON.stringify(itemListJsonLd)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navigation />

        {/* Hero Section */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-primary/10 via-accent/10 to-background border-b border-border/60">
          <div className="container mx-auto max-w-6xl text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 text-foreground">
              {language === "es"
                ? "Laboratorio Jíbaro en la Luna"
                : "Jíbaro en la Luna Lab"}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              {language === "es"
                ? "Apps, noticias, libros y tarot hechos desde la diáspora"
                : "Apps, news, books and tarot made from the diaspora"}
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto mb-10">
              <div className="rounded-xl border bg-card/80 p-4 shadow-sm">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {liveCounter}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {language === "es" ? "En vivo" : "Live"}
                </div>
              </div>
              <div className="rounded-xl border bg-card/80 p-4 shadow-sm">
                <div className="text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                  {inReviewCounter}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {language === "es" ? "En revisión" : "In review"}
                </div>
              </div>
              <div className="rounded-xl border bg-card/80 p-4 shadow-sm">
                <div className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400 tabular-nums">
                  {comingSoonCounter}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {language === "es" ? "Próximamente" : "Coming soon"}
                </div>
              </div>
            </div>

            <Button size="lg" onClick={() => scrollToIdea()}>
              {language === "es" ? "Cuéntanos tu idea" : "Tell us your idea"}
              <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border py-4 px-4">
          <div className="container mx-auto max-w-6xl flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 -mx-1 px-1"
              role="group"
              aria-label={language === "es" ? "Filtrar por categoría" : "Filter by category"}
            >
              {CATEGORY_CHIPS.map((chip) => {
                const isActive = activeCategory === chip.value;
                return (
                  <Button
                    key={chip.value}
                    type="button"
                    size="sm"
                    variant={isActive ? "default" : "outline"}
                    className="shrink-0 rounded-full"
                    onClick={() => updateFilter(chip.value, activeStatus)}
                  >
                    {chip[language]}
                  </Button>
                );
              })}
            </div>

            <div
              className="inline-flex items-center rounded-lg bg-muted p-1 overflow-x-auto max-w-full"
              role="group"
              aria-label={language === "es" ? "Filtrar por estado" : "Filter by status"}
            >
              {STATUS_SEGMENTS.map((seg) => {
                const isActive = activeStatus === seg.value;
                return (
                  <button
                    key={seg.value}
                    type="button"
                    onClick={() => updateFilter(activeCategory, seg.value)}
                    className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors motion-reduce:transition-none ${
                      isActive
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {seg[language]}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Showcase Content */}
        <main className="py-12 px-4">
          <div className="container mx-auto max-w-6xl space-y-12">
            {filteredProjects.length === 0 ? (
              <div className="rounded-xl border border-dashed p-10 text-center space-y-3">
                <p className="text-muted-foreground">
                  {language === "es"
                    ? "No hay proyectos con esa combinación de filtros."
                    : "No projects match that filter combination."}
                </p>
                <Button variant="outline" size="sm" onClick={() => updateFilter("all", "all")}>
                  {language === "es" ? "Ver todos" : "Show all"}
                </Button>
              </div>
            ) : (
              <>
                {featuredProjects.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground">
                      {language === "es" ? "Destacados" : "Featured"}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-300 motion-reduce:transition-none">
                      {featuredProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          language={language}
                          featured
                          onSelect={setSelectedProject}
                          onNavigateToIdea={(src) => scrollToIdea("ios_app", src)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {gridProjects.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-foreground">
                      {language === "es" ? "Más del laboratorio" : "More from the lab"}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300 motion-reduce:transition-none">
                      {gridProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          language={language}
                          onSelect={setSelectedProject}
                          onNavigateToIdea={(src) => scrollToIdea("other", src)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </main>

        {/* Services Section */}
        <section className="py-16 px-4 border-t border-border bg-card/40">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {language === "es" ? "Construimos contigo" : "We build with you"}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === "es"
                  ? "Llevamos las mismas herramientas que usamos en nuestro laboratorio a tu comunidad o negocio."
                  : "We bring the same tools we use in our lab to your community or business."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="flex flex-col justify-between border-border/80">
                <CardHeader className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Newspaper className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-2xl">
                    {language === "es"
                      ? "Noticias locales para tu comunidad"
                      : "Local news for your community"}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {language === "es"
                      ? "Tu ciudad, tu barrio o tu asociación con su propio diario digital. Fuentes oficiales, varios idiomas, aprobación antes de publicar y publicación automática en Facebook. Lo montamos y lo corremos por ti."
                      : "Your city, neighborhood or association with its own digital news site. Official sources, multiple languages, review before anything goes live, and automatic Facebook posts. We set it up and run it for you."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-3">
                  <Button onClick={() => scrollToIdea("local_news", "Local news service")}>
                    {language === "es" ? "Pide una propuesta" : "Request a proposal"}
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="outline" asChild>
                    <a
                      href="https://irvinechronicle.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {language === "es" ? "Mira Irvine Chronicle" : "See Irvine Chronicle"}
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="flex flex-col justify-between border-border/80">
                <CardHeader className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Cpu className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-2xl">
                    {language === "es"
                      ? "Apps y automatizaciones a la medida"
                      : "Custom apps and automations"}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-muted-foreground">
                    {language === "es"
                      ? "Apps para iPhone y Apple Watch, sitios web y flujos automáticos con IA. Del bosquejo al App Store."
                      : "iPhone and Apple Watch apps, websites and AI automations. From sketch to App Store."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => scrollToIdea("ios_app", "Custom apps service")}>
                    {language === "es" ? "Pide una propuesta" : "Request a proposal"}
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <IdeaContactForm
          language={language}
          preselectedType={preselectedType}
          preselectedSource={preselectedSource}
        />

        {/* Free Tools Compact Grid */}
        <section className="py-14 px-4 border-t border-border">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {language === "es"
                    ? "Herramientas gratuitas y open source"
                    : "Free and open-source tools"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {language === "es"
                    ? "Utilidades abiertas en GitHub para el día a día."
                    : "Open utilities on GitHub for everyday work."}
                </p>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <a
                  href="https://github.com/jribotba7651"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {freeTools.map((tool) => {
                const stats = repoData[tool.id];
                return (
                  <Card key={tool.id} className="flex flex-col justify-between">
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-base">{tool.name[language]}</CardTitle>
                      <CardDescription className="text-xs leading-relaxed">
                        {tool.tagline[language]}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 space-y-3">
                      {stats && (
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" aria-hidden="true" />
                            {stats.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                            {stats.forks_count}
                          </span>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <Button size="sm" variant="outline" className="h-8 text-xs" asChild>
                          <a
                            href={tool.primaryCta.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                            GitHub
                          </a>
                        </Button>
                        {tool.secondaryLinks.map((link) => (
                          <Button
                            key={link.url}
                            size="sm"
                            variant="ghost"
                            className="h-8 text-xs"
                            asChild
                          >
                            <a href={link.url} target="_blank" rel="noopener noreferrer">
                              {link.label[language]}
                            </a>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <ProjectDetailDialog
        project={selectedProject}
        language={language}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
        onNavigateToIdea={(src) => scrollToIdea("other", src)}
      />
    </>
  );
};

export default Projects;
