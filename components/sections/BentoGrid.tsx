import * as React from "react";
import { Link } from "@/components/ui/Link";
import { FEATURED_PROJECTS } from "@/data/featured-projects";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
} from "lucide-react";

export function BentoGrid() {
  const [erpProject, ...otherProjects] = FEATURED_PROJECTS;

  return (
    <section id="featured-work" className="py-16 md:py-20 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Proyek yang sudah berjalan
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Contoh sistem dan website yang sudah dipakai klien: ERP multi-tenant, keuangan sekolah, operasional bimbel, dan landing page kontraktor.
            </p>
          </div>

          <Button href="/projects" variant="secondary" size="md" className="gap-2 shrink-0">
            <span>Lihat semua proyek</span>
            <ArrowUpRight className="w-4 h-4 text-text-muted" />
          </Button>
        </div>

        {erpProject && (
          <div className="group relative rounded-2xl bg-surface-card border border-border-subtle hover:border-text-muted/40 p-5 sm:p-6 transition-colors duration-150">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <Link
                href={erpProject.caseStudyUrl}
                className="lg:col-span-7 block rounded-xl overflow-hidden border border-border-subtle bg-surface-ground"
              >
                <img
                  src={erpProject.image}
                  alt={`Tampilan ${erpProject.title}`}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover object-top"
                />
              </Link>

              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Badge>{erpProject.category}</Badge>
                  <span className="text-xs text-text-muted font-mono">{erpProject.status}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-text-primary">
                  <Link href={erpProject.caseStudyUrl} className="inline-flex items-center gap-2">
                    <span>{erpProject.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                  </Link>
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed">
                  {erpProject.description}
                </p>

                <ul className="space-y-2 text-sm text-text-secondary">
                  {erpProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-text-muted mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button href={erpProject.caseStudyUrl} variant="primary" size="sm" className="gap-1.5">
                    <span>Studi kasus</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Button>
                  {erpProject.githubUrl && (
                    <a
                      href={erpProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors duration-150"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repositori</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl bg-surface-card border border-border-subtle hover:border-text-muted/40 p-5 flex flex-col justify-between transition-colors duration-150"
            >
              <div className="space-y-4">
                <Link
                  href={project.caseStudyUrl}
                  className="block rounded-xl overflow-hidden border border-border-subtle bg-surface-ground"
                >
                  <img
                    src={project.image}
                    alt={`Tampilan ${project.title}`}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top"
                  />
                </Link>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge>{project.category}</Badge>
                    <span className="text-xs text-text-muted font-mono">{project.status}</span>
                  </div>
                  <h3 className="text-base font-medium tracking-tight text-text-primary leading-snug">
                    <Link href={project.caseStudyUrl} className="inline-flex items-start gap-1.5">
                      <span>{project.title}</span>
                    </Link>
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs text-text-secondary font-mono bg-surface-elevated rounded border border-border-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-subtle flex items-center justify-between gap-2">
                <Link
                  href={project.caseStudyUrl}
                  className="inline-flex items-center gap-1 text-sm text-text-primary hover:text-text-secondary transition-colors duration-150"
                >
                  <span>Baca studi kasus</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
                </Link>
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-150"
                  >
                    Buka situs
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
