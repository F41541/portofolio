"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SearchFilterBar } from "@/components/ui/SearchFilterBar";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/lib/projects";

export interface ProjectsIndexClientProps {
  projects: Project[];
}

export const ProjectsIndexClient: React.FC<ProjectsIndexClientProps> = ({
  projects,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const categories = useMemo(() => {
    const cats = new Set<string>();
    projects.forEach((p) => {
      if (p.frontmatter.category) cats.add(p.frontmatter.category);
    });
    const list = ["Semua", ...Array.from(cats)];
    if (projects.some((p) => Boolean(p.frontmatter.githubUrl)) && !list.includes("Open Source")) {
      list.push("Open Source");
    }
    return list;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const { frontmatter } = project;
      const matchesSearch =
        searchQuery.trim() === "" ||
        frontmatter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (frontmatter.subtitle &&
          frontmatter.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
        frontmatter.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        frontmatter.metrics.some((m) =>
          m.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory = (() => {
        if (selectedCategory === "Semua") return true;

        if (selectedCategory === "Open Source") {
          return (
            Boolean(frontmatter.githubUrl) ||
            frontmatter.category.toLowerCase().includes("open source") ||
            frontmatter.tags.some((t) => t.toLowerCase().includes("open source"))
          );
        }

        if (frontmatter.category.toLowerCase() === selectedCategory.toLowerCase()) {
          return true;
        }

        if (selectedCategory === "Full-Stack") {
          return frontmatter.category.toLowerCase().includes("full-stack");
        }
        if (selectedCategory === "Frontend & SPA") {
          return frontmatter.category.toLowerCase().includes("frontend");
        }
        if (selectedCategory === "Backend & API") {
          return (
            frontmatter.category.toLowerCase().includes("backend") ||
            frontmatter.category.toLowerCase().includes("api")
          );
        }

        return false;
      })();

      return matchesSearch && matchesCategory;
    });
  }, [projects, searchQuery, selectedCategory]);

  return (
    <section className="pt-16 pb-16 md:pt-20 md:pb-20 border-b border-border-subtle">
      <Container>
        <div className="max-w-2xl mb-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text-primary leading-[1.15]">
            Proyek dan studi kasus
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Website dan aplikasi yang sudah berjalan di produksi: sistem ERP multi-tenant, keuangan TK Pertiwi Panongan, operasional Bimbel AHE, dan landing page kontraktor Pesegi.id.
          </p>
        </div>

        <SearchFilterBar
          className="mb-8"
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchPlaceholder="Cari proyek atau teknologi"
        />

        <div className="mb-6 text-xs font-mono text-text-muted">
          Menampilkan {filteredProjects.length} dari {projects.length} proyek
          {selectedCategory !== "Semua" && (
            <> · kategori {selectedCategory}</>
          )}
          {searchQuery && (
            <> · kata kunci &ldquo;{searchQuery}&rdquo;</>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-2xl border border-border-subtle bg-surface-card">
            <Search className="w-6 h-6 text-text-muted mx-auto mb-3" />
            <h3 className="text-base font-medium text-text-primary">
              Tidak ada proyek yang cocok
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              Coba kata kunci lain atau ubah filter kategori.
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Semua");
              }}
              variant="secondary"
              size="sm"
              className="mt-4"
            >
              Reset filter
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
};
