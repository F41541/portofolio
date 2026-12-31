import * as React from "react";
import { Link } from "@/components/ui/Link";
import {
  ArrowLeft,
  User,
  Github,
  ExternalLink,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/lib/projects";

export function ProjectDetailHeader({ project }: { project: Project }) {
  const { frontmatter } = project;

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 font-medium group"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke semua proyek</span>
        </Link>

        <div className="hidden sm:flex items-center gap-2 text-xs text-text-muted">
          <Link href="/" className="hover:text-text-primary transition-colors duration-150">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-text-primary transition-colors duration-150">
            Proyek
          </Link>
          <span>/</span>
          <span className="text-text-secondary line-clamp-1 max-w-[180px]">
            {frontmatter.title}
          </span>
        </div>
      </div>

      <header className="rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 md:p-10 mb-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-text-primary leading-[1.15] max-w-4xl">
          {frontmatter.title}
        </h1>

        {frontmatter.subtitle && (
          <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
            {frontmatter.subtitle}
          </p>
        )}

        {frontmatter.metrics && frontmatter.metrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-border-subtle">
            {frontmatter.metrics.map((metric, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-xs text-text-muted font-mono">
                  0{idx + 1}
                </div>
                <span className="text-sm sm:text-base font-medium text-text-primary block">
                  {metric}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs text-text-secondary font-mono bg-surface-elevated rounded border border-border-subtle"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {frontmatter.githubUrl && (
              <Button
                href={frontmatter.githubUrl}
                variant="secondary"
                size="md"
                className="gap-2"
              >
                <Github className="w-4 h-4" />
                <span>Repositori</span>
              </Button>
            )}
            {frontmatter.liveDemoUrl && (
              <Button
                href={frontmatter.liveDemoUrl}
                variant="primary"
                size="md"
                className="gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Demo</span>
              </Button>
            )}
          </div>
        </div>
      </header>
    </>
  );
}

export function ProjectAuthorFooter({ project }: { project: Project }) {
  const { frontmatter } = project;

  return (
    <div className="mt-16 pt-8 border-t border-border-subtle">
      <div className="p-6 rounded-2xl border border-border-subtle bg-surface-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-elevated border border-border-subtle flex items-center justify-center text-text-muted shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-text-primary">
              Developer: {frontmatter.author}
            </h4>
            <p className="mt-0.5 text-xs sm:text-sm text-text-secondary">
              Arsitektur full-stack, optimasi database, dan implementasi web.
            </p>
          </div>
        </div>

        <Button href="/projects" variant="secondary" size="sm" className="gap-1.5 shrink-0">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Lihat proyek lain</span>
        </Button>
      </div>
    </div>
  );
}

export function ProjectSidebarInfo({
  project,
  formattedDate,
}: {
  project: Project;
  formattedDate: string;
}) {
  const { frontmatter, readingTime, wordCount } = project;

  return (
    <div className="pt-5 border-t border-border-subtle text-xs space-y-3">
      <div className="flex justify-between gap-4">
        <span className="text-text-muted">Kategori</span>
        <span className="text-text-primary font-medium text-right">{frontmatter.category}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-text-muted">Estimasi baca</span>
        <span className="text-text-primary font-medium">{readingTime}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-text-muted">Jumlah kata</span>
        <span className="text-text-primary font-medium font-mono tabular-nums">{wordCount}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-text-muted">Tanggal rilis</span>
        <span className="text-text-primary font-medium">{formattedDate}</span>
      </div>
    </div>
  );
}

export function ProjectPillars() {
  return (
    <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 text-xs space-y-3">
      <div className="flex items-center gap-2 text-text-secondary font-medium">
        <Layers className="w-4 h-4 text-text-muted" />
        <span>Pilar utama sistem</span>
      </div>
      <div className="space-y-2 pt-1 text-text-secondary">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-text-muted shrink-0" />
          <span>Performa tinggi dan latensi rendah</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-text-muted shrink-0" />
          <span>Arsitektur bersih dan terstruktur</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-text-muted shrink-0" />
          <span>Keamanan dan integritas data terjamin</span>
        </div>
      </div>
    </div>
  );
}
