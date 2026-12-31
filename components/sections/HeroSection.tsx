import * as React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { ArrowRight, Check, MessageSquare } from "lucide-react";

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

          {/* Right: project spec sheet, built from real case study data */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-7 shadow-sm">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-border-subtle">
                <span className="text-xs text-text-muted">Spesifikasi proyek</span>
                <span className="text-xs font-mono text-text-muted">2026</span>
              </div>

              <div className="pt-5 space-y-2">
                <h2 className="text-lg sm:text-xl font-medium tracking-tight text-text-primary">
                  ERP SaaS Multi-Tenant UMKM
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Platform operasional bisnis dengan tenant terisolasi, gudang, manufaktur, dan POS.
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 mt-4 border-y border-border-subtle text-sm">
                <div>
                  <dt className="text-xs text-text-muted">Stack</dt>
                  <dd className="text-text-primary mt-0.5">Laravel 12 · Vue 3</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Database</dt>
                  <dd className="text-text-primary mt-0.5">MySQL</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Peran</dt>
                  <dd className="text-text-primary mt-0.5">Full-stack</dd>
                </div>
                <div>
                  <dt className="text-xs text-text-muted">Status</dt>
                  <dd className="text-text-primary mt-0.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
                    Produksi
                  </dd>
                </div>
              </dl>

              <ul className="pt-5 space-y-2.5 text-sm text-text-secondary">
                {[
                  "Multi-tenant dengan subdomain terisolasi",
                  "Procurement, stok, QC, dan manufaktur",
                  "POS kasir dan katalog API publik",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-text-muted mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between">
                <span className="text-xs font-mono text-text-muted">
                  modules: 6 · api: publik
                </span>
                <Link
                  href="/projects/erp-saas-umkm"
                  className="inline-flex items-center gap-1.5 text-sm text-text-primary hover:text-text-secondary transition-colors duration-150"
                >
                  <span>Baca studi kasus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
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
