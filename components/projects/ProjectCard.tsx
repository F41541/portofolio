import React from "react";
import { Link } from "@/components/ui/Link";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/lib/projects";

export interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, featured = false }) => {
  const { frontmatter, slug } = project;

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-card p-6 transition-colors duration-150 hover:border-text-muted/40 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="space-y-4">
        {frontmatter.image && (
          <Link
            href={`/projects/${slug}`}
            className="block rounded-xl overflow-hidden border border-border-subtle bg-surface-ground"
          >
            <img
              src={frontmatter.image}
              alt={`Tampilan ${frontmatter.title}`}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover object-top"
            />
          </Link>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <Badge>{frontmatter.category}</Badge>
            {frontmatter.featured && <Badge>Studi kasus pilihan</Badge>}
          </div>

          <span className="text-xs font-mono text-text-muted">
            {frontmatter.date}
          </span>
        </div>

        <div>
          <h3 className="text-xl font-medium tracking-tight text-text-primary">
            <Link
              href={`/projects/${slug}`}
              className="focus:outline-none inline-flex items-center gap-2"
            >
              <span>{frontmatter.title}</span>
              <ArrowUpRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0" />
            </Link>
          </h3>
          {frontmatter.subtitle && (
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              {frontmatter.subtitle}
            </p>
          )}
        </div>

        {frontmatter.metrics && frontmatter.metrics.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {frontmatter.metrics.map((metric, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-text-secondary">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-text-muted shrink-0" aria-hidden="true" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 pt-2">
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs text-text-secondary bg-surface-elevated rounded border border-border-subtle font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {frontmatter.githubUrl && (
            <a
              href={frontmatter.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lihat source code di GitHub"
              className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-150 flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source code</span>
            </a>
          )}
          {frontmatter.liveDemoUrl && (
            <a
              href={frontmatter.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka live demo"
              className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-150 flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Demo</span>
            </a>
          )}
        </div>

        <Button href={`/projects/${slug}`} variant="secondary" size="sm" className="gap-1.5">
          <span>Baca studi kasus</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
        </Button>
      </div>
    </div>
  );
};
