import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { LabProject } from "@/data/projects";
import { CATEGORY_ICON, PLATFORM_META, STATUS_LABELS, STATUS_STYLES } from "./ProjectCard";

interface ProjectDetailDialogProps {
  project: LabProject | null;
  language: "es" | "en";
  onOpenChange: (open: boolean) => void;
  onNavigateToIdea: (sourceLabel?: string) => void;
}

export const ProjectDetailDialog = ({
  project,
  language,
  onOpenChange,
  onNavigateToIdea,
}: ProjectDetailDialogProps) => {
  if (!project) return null;

  const CategoryIcon = CATEGORY_ICON[project.category];
  const isExternalPrimary = project.primaryCta.url.startsWith("http");
  const isIdeaPrimary = project.primaryCta.url === "#idea";

  return (
    <Dialog open={Boolean(project)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {project.image ? (
          <div className="overflow-hidden rounded-lg bg-muted max-h-64 flex items-center justify-center">
            <img
              src={project.image}
              alt={project.name[language]}
              className="h-full max-h-64 w-full object-contain"
            />
          </div>
        ) : (
          <div className="flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 via-accent/10 to-muted/40">
            <CategoryIcon className="h-9 w-9 text-primary" aria-hidden="true" />
          </div>
        )}

        <DialogHeader className="space-y-2 text-left">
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
          <DialogTitle className="text-2xl">{project.name[language]}</DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-muted-foreground">
            {project.tagline[language]}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.platforms.map((platform) => {
              const { label, Icon } = PLATFORM_META[platform];
              return (
                <span
                  key={platform}
                  className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </span>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {isIdeaPrimary ? (
              <Button
                onClick={() => {
                  onOpenChange(false);
                  onNavigateToIdea(project.name[language]);
                }}
              >
                {project.primaryCta.label[language]}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            ) : isExternalPrimary ? (
              <Button asChild>
                <a href={project.primaryCta.url} target="_blank" rel="noopener noreferrer">
                  {project.primaryCta.label[language]}
                  <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Button asChild>
                <Link to={project.primaryCta.url} onClick={() => onOpenChange(false)}>
                  {project.primaryCta.label[language]}
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            )}

            {project.secondaryLinks.map((link) => {
              const isExt = link.url.startsWith("http");
              return isExt ? (
                <Button key={link.url} variant="outline" asChild>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label[language]}
                    <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <Button key={link.url} variant="outline" asChild>
                  <Link to={link.url} onClick={() => onOpenChange(false)}>
                    {link.label[language]}
                  </Link>
                </Button>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};