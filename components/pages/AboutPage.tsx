import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ContactCta } from "@/components/sections/ContactCta";
import { ProfilePageJsonLd, BreadcrumbListJsonLd } from "@/components/seo";
import { SITE_URL } from "@/lib/utils";
import { TECH_STACK, TECH_CATEGORIES } from "@/data/tech-stack";

const PRINCIPLES = [
  {
    title: "Dikerjakan langsung oleh developer",
    subtitle: "Komunikasi tanpa perantara",
    description:
      "Anda berdiskusi langsung dengan orang yang menulis kodenya. Kebutuhan bisa dijelaskan apa adanya, pertanyaan teknis dijawab tanpa diteruskan ke pihak lain.",
  },
  {
    title: "Kode dan aset diserahkan ke klien",
    subtitle: "Tidak ada penguncian vendor",
    description:
      "Setelah proyek selesai, kode sumber, aset desain, dan panduan penggunaan diserahkan. Domain dan hosting bisa atas nama bisnis Anda sendiri.",
  },
  {
    title: "Mengikuti alur kerja bisnis",
    subtitle: "Bukan template dipaksakan",
    description:
      "Aplikasi dibangun menyesuaikan proses yang sudah berjalan di tim Anda: pencatatan stok, keuangan, jadwal, atau alur persetujuan.",
  },
  {
    title: "Ditulis untuk mudah dirawat",
    subtitle: "Struktur yang jelas",
    description:
      "Kode disusun dengan pemisahan tanggung jawab yang jelas, penamaan konsisten, dan dokumentasi singkat agar pengembang berikutnya mudah melanjutkan.",
  },
];

const SERVICES_LIST = [
  {
    title: "Website profil & UMKM",
    desc: "Landing page dan website perusahaan yang cepat, mobile-friendly, dan teroptimasi SEO lokal.",
  },
  {
    title: "Toko online & katalog produk",
    desc: "Katalog produk, keranjang, dashboard admin, dan integrasi payment gateway bila diperlukan.",
  },
  {
    title: "Aplikasi web & portal klien",
    desc: "Aplikasi interaktif, portal pelanggan, dan dashboard dengan autentikasi serta hak akses.",
  },
  {
    title: "Sistem bisnis & ERP",
    desc: "ERP multi-tenant, POS kasir, manajemen stok, keuangan lembaga, dan sistem operasional bimbel.",
  },
];

const INDUSTRIES = [
  "UMKM & toko lokal",
  "Lembaga pendidikan & bimbel",
  "Kontraktor & jasa konstruksi",
  "Retail & F&B",
  "Lembaga & yayasan",
];

const SOFTWARE_STACK = TECH_CATEGORIES.filter((c) => c.id !== "all").map((cat) => ({
  category: cat.label,
  items: TECH_STACK.filter((t) => t.category === cat.id).map((t) => t.name),
}));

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
        <Container className="space-y-12">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text-primary leading-[1.15]">
              Studio web di Cirebon untuk bisnis yang ingin tumbuh
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              <strong className="font-medium text-text-primary">Laxstudio Dev</strong> adalah studio pengembangan website dan aplikasi web yang berbasis di Sedong, Kabupaten Cirebon, Jawa Barat.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed border-l-2 border-border-subtle pl-5">
              <p>
                Kami membantu UMKM, lembaga pendidikan, dan bisnis membangun website yang mudah ditemukan calon pelanggan serta aplikasi yang merapikan pekerjaan harian.
              </p>
              <p>
                Layanan mencakup website berbasis <strong className="font-medium text-text-primary">Astro</strong>, aplikasi web <strong className="font-medium text-text-primary">Next.js dan React</strong>, hingga sistem bisnis <strong className="font-medium text-text-primary">Laravel, Vue, dan Livewire</strong> dengan database MySQL atau PostgreSQL.
              </p>
              <p>
                Setiap proyek dimulai dari memahami cara bisnis Anda bekerja, lalu membangun solusi yang sesuai kebutuhan dan mudah dirawat setelah selesai.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border-subtle">
            <div>
              <div className="text-sm font-medium text-text-primary">Berbasis di Cirebon</div>
              <p className="text-sm text-text-muted mt-1">Desa Sedonglor, Kec. Sedong, Kab. Cirebon, Jawa Barat.</p>
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">Layanan Ciayumajakuning & nasional</div>
              <p className="text-sm text-text-muted mt-1">Cirebon, Indramayu, Majalengka, Kuningan, serta klien online di seluruh Indonesia.</p>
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
              Layanan
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Pilih jenis pekerjaan yang paling dekat dengan kebutuhan bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SERVICES_LIST.map((service) => (
              <Card key={service.title} className="p-6 space-y-2">
                <h3 className="text-base font-medium text-text-primary">{service.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{service.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Cara kerja
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Prinsip yang dipakai di setiap proyek.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-surface-card border border-border-subtle space-y-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base font-medium text-text-primary">{item.title}</h3>
                  <span className="font-mono text-xs text-text-muted">0{idx + 1}</span>
                </div>
                <div className="text-xs font-mono text-text-muted">{item.subtitle}</div>
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Industri yang dilayani
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Pengalaman proyek mencakup beberapa jenis bisnis dan lembaga.
            </p>
          </div>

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
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Software dan framework
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Teknologi yang dipakai untuk membangun website dan aplikasi web produksi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SOFTWARE_STACK.map((group, idx) => (
              <Card key={idx} className="p-5 space-y-4">
                <div className="text-xs font-mono text-text-muted">{group.category}</div>
                <ul className="space-y-2">
                  {group.items.map((item, i) => (
                    <li key={i} className="text-sm text-text-primary flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-text-muted shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </div>
  );
}
