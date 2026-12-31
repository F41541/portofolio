"use client";

import * as React from "react";
import { Link } from "@/components/ui/Link";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/featured-projects";
import { cn } from "@/lib/utils";

export function HeroSpecCard() {
  const projects = FEATURED_PROJECTS;
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const count = projects.length;

  React.useEffect(() => {
    if (count <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  if (count === 0) return null;
  const project = projects[index % count];

  return (
    <div
      className="rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-7 shadow-sm"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Spesifikasi proyek"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-border-subtle">
        <span className="text-xs text-text-muted">Spesifikasi proyek</span>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih proyek yang ditampilkan">
          {projects.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Tampilkan ${item.title}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald",
                i === index ? "w-5 bg-accent-emerald" : "w-1.5 bg-border-subtle hover:bg-text-muted"
              )}
            />
          ))}
        </div>
      </div>

      <div key={project.id} className="animate-spec-in pt-5 space-y-2">
        <h2 className="text-lg sm:text-xl font-medium tracking-tight text-text-primary">
          {project.title}
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          {project.description}
        </p>
      </div>

      <div key={`${project.id}-body`} className="animate-spec-in">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 mt-4 border-y border-border-subtle text-sm">
          <div>
            <dt className="text-xs text-text-muted">Stack</dt>
            <dd className="text-text-primary mt-0.5">{project.spec.stack}</dd>
          </div>
          <div>
            <dt className="text-xs text-text-muted">Database</dt>
            <dd className="text-text-primary mt-0.5">{project.spec.database}</dd>
          </div>
          <div>
            <dt className="text-xs text-text-muted">Peran</dt>
            <dd className="text-text-primary mt-0.5">{project.spec.role}</dd>
          </div>
          <div>
            <dt className="text-xs text-text-muted">Status</dt>
            <dd className="text-text-primary mt-0.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
              {project.status}
            </dd>
          </div>
        </dl>

        <ul className="pt-5 space-y-2.5 text-sm text-text-secondary">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 w-1 h-1 rounded-full bg-text-muted shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
          <span className="text-xs font-mono text-text-muted">
            {project.spec.meta}
          </span>
          <Link
            href={project.caseStudyUrl}
            className="inline-flex items-center gap-1.5 text-sm text-text-primary hover:text-text-secondary transition-colors duration-150"
          >
            <span>Baca studi kasus</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
