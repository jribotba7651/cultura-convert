import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  Watch,
  Globe,
  Chrome,
  Monitor,
  BookOpen,
  Newspaper,
  Sparkles,
  Wrench,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import type { LabProject, ProjectCategory, ProjectPlatform, ProjectStatus } from "@/data/projects";

interface ProjectCardProps {
  project: LabProject;
  language: "es" | "en";
  featured?: boolean;
  onSelect: (project: LabProject) => void;
  onNavigateToIdea: (sourceLabel?: string) => void;
}

export const STATUS_STYLES: Record<ProjectStatus, string> = {
  live: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  in_review: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  coming_soon: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30",
};

export const STATUS_LABELS: Record<ProjectStatus, { es: string; en: string }> = {
  live: { es: "En vivo", en: "Live" },
  in_review: { es: "En revisión", en: "In review" },
  coming_soon: { es: "Próximamente", en: "Coming soon" },
};

export const PLATFORM_META: Record<ProjectPlatform, { label: string; Icon: typeof Smartphone }> = {
  iphone: { label: "iPhone", Icon: Smartphone },
  watch: { label: "Apple Watch", Icon: Watch },
  web: { label: "Web", Icon: Globe },
  chrome: { label: "Chrome", Icon: Chrome },
  windows: { label: "Windows", Icon: Monitor },
  kindle: { label: "Kindle", Icon: BookOpen },
};

export const CATEGORY_ICON: Record<ProjectCategory, typeof Smartphone> = {
  apps: Smartphone,
  news: Newspaper,
  books: BookOpen,
  tarot: Sparkles,
  tools: Wrench,
};

export const ProjectCard = ({
  project,
  language,
  featured = false,
  onSelect,
  onNavigateToIdea,
}: ProjectCardProps) => {
  const CategoryIcon = CATEGORY_ICON[project.category];
  const isExternalPrimary = project.primaryCta.url.startsWith("http");
  const isIdeaPrimary = project.primaryCta.url === "#idea";

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={handleCardKeyDown}
      className={`group relative flex flex-col justify-between overflow-hidden border transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-xl hover:border-primary/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
        featured ? "border-primary/30 bg-card shadow-md" : "bg-card"
      }`}
    >
      <div>
        {project.image ? (
          <div className="relative h-48 w-full overflow-hidden bg-muted">
            <img
              src={project.image}
              alt={project.name[language]}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-105 motion-reduce:group-hover:scale-100"
            />
          </div>
        ) : (
          <div className="flex h-24 items-center justify-between bg-gradient-to-br from-primary/10 via-accent/10 to-muted/40 px-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background/90 text-primary shadow-sm border border-border/60">
              <CategoryIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            {featured && (
              <Badge variant="default" className="text-xs uppercase tracking-wider">
                {language === "es" ? "Destacado" : "Featured"}
              </Badge>
            )}
          </div>
        )}

        <CardHeader className="space-y-3 pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={STATUS_STYLES[project.status]}>
              {STATUS_LABELS[project.status][language]}
            </Badge>
            {project.statusNote && (
              <Badge variant="secondary" className="text-xs font-normal">
                {project.statusNote[language]}
              </Badge>
            )}
          </div>

          <CardTitle className={`${featured ? "text-2xl" : "text-xl"} group-hover:text-primary transition-colors`}>
            {project.name[language]}
          </CardTitle>

          <CardDescription className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            {project.tagline[language]}
          </CardDescription>
        </CardHeader>
      </div>

      <CardContent className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {project.platforms.map((platform) => {
            const { label, Icon } = PLATFORM_META[platform];
            return (
              <span
                key={platform}
                className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1"
                title={label}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
          {isIdeaPrimary ? (
            <Button
              size={featured ? "default" : "sm"}
              onClick={() => onNavigateToIdea(project.name[language])}
            >
              {project.primaryCta.label[language]}
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Button>
          ) : isExternalPrimary ? (
            <Button size={featured ? "default" : "sm"} asChild>
              <a href={project.primaryCta.url} target="_blank" rel="noopener noreferrer">
                {project.primaryCta.label[language]}
                <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          ) : (
            <Button size={featured ? "default" : "sm"} asChild>
              <Link to={project.primaryCta.url}>
                {project.primaryCta.label[language]}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          )}

          {project.secondaryLinks.map((link) => {
            const isExt = link.url.startsWith("http");
            return isExt ? (
              <Button key={link.url} variant="ghost" size="sm" asChild>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label[language]}
                </a>
              </Button>
            ) : (
              <Button key={link.url} variant="ghost" size="sm" asChild>
                <Link to={link.url}>{link.label[language]}</Link>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};