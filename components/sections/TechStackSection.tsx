"use client";

import * as React from "react";
import { TECH_STACK, TECH_CATEGORIES } from "@/data/tech-stack";
import type { TechCategory, TechItem } from "@/data/tech-stack";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = React.useState<TechCategory>("all");

  const filteredSkills = React.useMemo(() => {
    if (activeCategory === "all") return TECH_STACK;
    return TECH_STACK.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const getLevelBadgeVariant = (level: TechItem["level"]): "emerald" | "cyan" | "neutral" => {
    switch (level) {
      case "Mastery":
        return "emerald";
      case "Advanced":
        return "cyan";
      default:
        return "neutral";
    }
  };

  return (
    <section id="tech-stack" className="py-16 md:py-24 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
            Tech stack yang dipakai sehari-hari
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Teknologi yang saya gunakan untuk membangun website, aplikasi web, dan sistem bisnis produksi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-card rounded-xl border border-border-subtle w-fit max-w-full overflow-x-auto">
          {TECH_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === "all"
                ? TECH_STACK.length
                : TECH_STACK.filter((s) => s.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald active:scale-[0.98] ${
                  isActive
                    ? "bg-surface-elevated text-text-primary font-medium"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[11px] font-mono text-text-muted">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((tech) => (
            <Card key={tech.name} className="p-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium text-base text-text-primary">
                      {tech.name}
                    </h3>
                    <div className="text-xs text-text-muted mt-0.5">
                      {tech.years} tahun · {tech.category.replace("-", " / ")}
                    </div>
                  </div>
                  <Badge variant={getLevelBadgeVariant(tech.level)}>
                    {tech.level}
                  </Badge>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed">
                  {tech.productionUsage}
                </p>
              </div>

              <div className="pt-3 mt-4 border-t border-border-subtle flex flex-wrap gap-1.5">
                {tech.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs text-text-secondary font-mono bg-surface-elevated rounded border border-border-subtle"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
