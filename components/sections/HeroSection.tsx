import * as React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroSpecCard } from "@/components/sections/HeroSpecCard";
import { ArrowRight, MessageSquare } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/6287894380774?text=" +
  encodeURIComponent(
    "Halo Laxstudio Dev, saya ingin konsultasi pembuatan website atau aplikasi web."
  );

const capabilities = [
  { label: "Website & SEO lokal", value: "Astro statis" },
  { label: "Aplikasi & SaaS", value: "Next.js, React" },
  { label: "Sistem bisnis", value: "Laravel, Vue" },
  { label: "Database", value: "MySQL, PostgreSQL" },
];

export function HeroSection() {
  return (
    <section className="border-b border-border-subtle">
      <Container className="pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: headline and actions */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono text-text-muted">
              Laxstudio Dev · Cirebon, Jawa Barat
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.02em] text-text-primary leading-[1.06]">
              Website dan aplikasi web untuk{" "}
              <span className="relative inline-block whitespace-nowrap">
                bisnis Anda
                <svg
                  className="absolute left-0 -bottom-1.5 w-full h-2.5 text-accent-emerald"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8C42 3 92 3 132 6C158 8 180 7 198 4"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-xl">
              Laxstudio Dev membangun website Astro yang cepat, aplikasi Laravel + Vue, dan produk Next.js untuk UMKM, lembaga, dan bisnis — dari brief sampai rilis.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                href={WHATSAPP_URL}
                variant="primary"
                size="lg"
                className="gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi gratis via WhatsApp</span>
              </Button>
              <Button href="/store" variant="secondary" size="lg" className="gap-2 group">
                <span>Lihat paket layanan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Button>
            </div>

            <p className="text-xs text-text-muted">
              Balasan kurang dari 24 jam · Melayani Cirebon dan seluruh Indonesia
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroSpecCard />
          </div>
        </div>

        {/* Quiet facts strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-8 border-t border-border-subtle">
          {capabilities.map((item) => (
            <div key={item.label}>
              <div className="text-xs text-text-muted">{item.label}</div>
              <div className="text-sm font-medium text-text-primary mt-1">{item.value}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
