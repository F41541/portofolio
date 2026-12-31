import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactCta } from "@/components/sections/ContactCta";
import { ProfilePageJsonLd, BreadcrumbListJsonLd } from "@/components/seo";
import { SITE_URL } from "@/lib/utils";

const PRINCIPLES = [
  {
    title: "Dikerjakan langsung",
    description:
      "Komunikasi dan pengerjaan langsung dengan developer yang menulis kodenya, tanpa perantara.",
  },
  {
    title: "Mengikuti alur bisnis",
    description:
      "Website dan aplikasi disesuaikan dengan cara kerja tim Anda, bukan dipaksakan ke template.",
  },
  {
    title: "Kode dan aset milik Anda",
    description:
      "Kode sumber, aset desain, domain, dan panduan penggunaan diserahkan setelah proyek selesai.",
  },
];

const INDUSTRIES = [
  "UMKM & toko lokal",
  "Lembaga pendidikan & bimbel",
  "Kontraktor & jasa konstruksi",
  "Retail & F&B",
  "Lembaga & yayasan",
];

export default function AboutPage() {
  return (
    <div className="relative flex-1 flex flex-col">
      <ProfilePageJsonLd
        name="Tentang | Laxstudio Dev"
        description="Profil Laxstudio Dev, studio pengembangan website dan aplikasi web di Cirebon untuk UMKM, lembaga pendidikan, dan bisnis."
        url={`${SITE_URL}/about`}
      />
      <BreadcrumbListJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          { name: "Tentang", url: `${SITE_URL}/about` },
        ]}
      />

      <section className="pt-16 pb-16 md:pt-20 md:pb-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-mono text-text-muted">Tentang</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text-primary leading-[1.15]">
              Studio web di Cirebon untuk bisnis yang ingin tumbuh
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              <strong className="font-medium text-text-primary">Laxstudio Dev</strong> adalah studio pengembangan website dan aplikasi web yang berbasis di Sedong, Kabupaten Cirebon, Jawa Barat.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-2xl">
              Kami membantu UMKM, lembaga pendidikan, dan bisnis membangun website yang mudah ditemukan calon pelanggan serta aplikasi yang merapikan pekerjaan harian — mulai dari website Astro, aplikasi Next.js, hingga sistem bisnis Laravel dan Vue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border-subtle">
            <div>
              <div className="text-sm font-medium text-text-primary">Berbasis di Cirebon</div>
              <p className="text-sm text-text-muted mt-1">Desa Sedonglor, Kec. Sedong, Kab. Cirebon, Jawa Barat.</p>
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">Layanan Ciayumajakuning & nasional</div>
              <p className="text-sm text-text-muted mt-1">Cirebon, Indramayu, Majalengka, Kuningan, dan klien online di seluruh Indonesia.</p>
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">Kode dan aset milik klien</div>
              <p className="text-sm text-text-muted mt-1">Diserahkan lengkap beserta panduan penggunaan setelah proyek selesai.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Cara kami bekerja
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Prinsip yang dipakai di setiap proyek.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-surface-card border border-border-subtle space-y-3"
              >
                <span className="font-mono text-xs text-text-muted">0{idx + 1}</span>
                <h3 className="text-base font-medium text-text-primary">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-xs font-medium text-text-muted">Industri yang dilayani</div>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((industry) => (
                <span
                  key={industry}
                  className="px-3 py-1.5 text-sm text-text-secondary bg-surface-card border border-border-subtle rounded-lg"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/store" variant="primary" size="md">Lihat paket layanan</Button>
            <Button href="/projects" variant="secondary" size="md">Lihat proyek</Button>
          </div>
        </Container>
      </section>

      <ContactCta />
    </div>
  );
}
