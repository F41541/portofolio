
import {
  Globe,
  CheckCircle2,
  MapPin,
  MessageSquare,
  ArrowRight,
  Clock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Database,
  CreditCard,
  ChevronRight,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ContactCta } from "@/components/sections/ContactCta";
import {
  BreadcrumbListJsonLd,
  LocalBusinessJsonLd,
  FAQPageJsonLd,
} from "@/components/seo";
import { SITE_URL } from "@/lib/utils";

const SERVICES = [
  {
    id: "website-astro-seo",
    icon: <Globe className="w-6 h-6 text-text-muted" />,
    title: "Website UMKM, Profil Bisnis & Local SEO",
    description:
      "Website profil profesional, landing page promosi kilat, dan katalog UMKM berbasis Astro. Dioptimasi untuk kecepatan loading instan (< 1.5 detik), integrasi Google Maps, tombol WhatsApp, dan ranking Google Local SEO.",
    features: [
      "Desain Eksklusif, Mobile-Friendly & Cepat (< 1.5 detik)",
      "SEO On-Page Terstruktur (Google Search & Maps Lokal)",
      "Integrasi Tombol WhatsApp Chat & Formulir Kontak",
      "Termasuk Hosting Statis & Panduan Kelola Konten",
    ],
    price: "Mulai Rp 500.000",
    stack: "Astro + Tailwind CSS",
    badge: "Mulai Murah",
  },
  {
    id: "ecommerce-duitku-store",
    icon: <CreditCard className="w-6 h-6 text-text-muted" />,
    title: "Toko Online & Integrasi Payment Gateway Duitku",
    description:
      "Terima pembayaran otomatis dari pelanggan secara instan melalui QRIS, Virtual Account bank nasional (BCA, Mandiri, BRI, BNI), dan gerai retail via integrasi resmi gateway Duitku.",
    features: [
      "Katalog Produk Lengkap & Keranjang Belanja Ringkas",
      "Integrasi Resmi Duitku (QRIS & VA Otomatis)",
      "Notifikasi Konfirmasi Bayar Otomatis via Webhook",
      "Dashboard Admin Pantau Pesanan & Mutasi Masuk",
    ],
    price: "Mulai Rp 1.200.000",
    stack: "E-Commerce + Duitku API v2",
    badge: "QRIS & VA",
  },
  {
    id: "webapp-nextjs-saas",
    icon: <Sparkles className="w-6 h-6 text-text-muted" />,
    title: "Web App Interaktif, Portal Klien & SaaS MVP",
    description:
      "Aplikasi web interaktif, portal klien terproteksi, dan dashboard analitik bervelocity tinggi berbasis Next.js 16 (App Router), React 19, Prisma ORM, dan standar UI modern shadcn/ui.",
    features: [
      "Arsitektur Next.js 16 Server Components & App Router",
      "Database Relasional Type-Safe dengan Prisma ORM",
      "Sistem Otentikasi Lengkap (OAuth Google & Email)",
      "Dashboard Statistik Interaktif & Visualisasi Real-Time",
    ],
    price: "Mulai Rp 2.500.000",
    stack: "Next.js 16 + React 19 + Prisma",
    badge: "SaaS & Portal",
  },
  {
    id: "business-system-laravel",
    icon: <Database className="w-6 h-6 text-text-muted" />,
    title: "Sistem Informasi Bisnis, POS Kasir & ERP",
    description:
      "Pengembangan sistem backend Laravel, Vue 3, dan Inertia.js untuk otomatisasi operasional bisnis, inventory gudang multi-cabang, kasir POS online, dan pelaporan keuangan berkala berbasis business logic.",
    features: [
      "Arsitektur Monolitik Inertia.js v2 + Vue 3 Bertenaga",
      "Manajemen Stok Gudang Multi-Cabang & POS Kasir Online",
      "Granular Role & Permission Pengguna Terproteksi (RBAC)",
      "Otomatisasi Ekspor Laporan Keuangan ke PDF / Excel",
    ],
    price: "Mulai Rp 3.500.000",
    stack: "Laravel 11/12 + Vue 3 + Inertia.js",
    badge: "Flagship",
    isPopular: true,
  },
];

const LOCAL_AREAS = [
  {
    name: "Kabupaten Cirebon",
    desc: "Sedong, Lemahabang, Sindanglaut, Sumber, Ciledug, Weru, Kedawung, Arjawinangun, dan seluruh kecamatan se-Kabupaten Cirebon.",
  },
  {
    name: "Kota Cirebon",
    desc: "Kesambi, Kejaksan, Harjamukti, Pekalipan, Lemahwungkuk, dan kawasan bisnis pusat kota.",
  },
  {
    name: "Basis Operasional (Studio)",
    desc: "Desa Sedonglor, Kecamatan Sedong, Kabupaten Cirebon, Jawa Barat 45189.",
  },
  {
    name: "Wilayah Ciayumajakuning",
    desc: "Kabupaten Kuningan (Cilimus, Jalaksana, Kota Kuningan), Majalengka, dan Indramayu.",
  },
];

const FAQS = [
  {
    question: "Berapa biaya jasa pembuatan website atau aplikasi di Cirebon oleh Laxstudio Dev?",
    answer:
      "Biaya sangat fleksibel dan transparan menyesuaikan skala kebutuhan Anda. Untuk Website Profil & UMKM mulai dari Rp 500.000. Untuk Toko Online dengan gateway pembayaran Duitku mulai dari Rp 1.200.000. Untuk Web App interaktif Next.js mulai Rp 2.500.000, dan untuk Sistem Informasi Bisnis, Kasir POS & ERP berbasis Laravel + Vue mulai dari Rp 3.500.000. Seluruh paket sudah termasuk konsultasi, domain, hosting, dan garansi teknis.",
  },
  {
    question: "Apakah bisa konsultasi langsung (tatap muka / offline) di wilayah Cirebon atau Sedong?",
    answer:
      "Bisa. Untuk klien yang berdomisili di wilayah Kabupaten Cirebon, Kota Cirebon, Kecamatan Sedong, dan sekitarnya (termasuk Kuningan), kita dapat menjadwalkan pertemuan tatap muka untuk mendiskusikan kebutuhan sistem, rancangan alur bisnis, serta demonstrasi aplikasi secara langsung.",
  },
  {
    question: "Berapa lama estimasi waktu pengerjaan proyek website?",
    answer:
      "Untuk landing page atau website profil bisnis sederhana membutuhkan waktu sekitar 3–7 hari kerja. Sedangkan untuk sistem aplikasi web kustom, sistem kasir, atau modul ERP biasanya memakan waktu antara 2 hingga 4 minggu tergantung pada kompleksitas fitur yang diminta.",
  },
  {
    question: "Apa keunggulan Laxstudio Dev dibandingkan pembuat website lainnya di Cirebon?",
    answer:
      "Laxstudio Dev adalah studio pengembangan web di Cirebon yang mengerjakan proyek secara langsung tanpa perantara. Setiap website dibangun dengan performa tinggi, teroptimasi SEO lokal, mobile responsive, dan didukung pemeliharaan berkelanjutan.",
  },
  {
    question: "Apakah website yang dibuat sudah terdaftar dan bisa dicari di Google?",
    answer:
      "Ya, setiap website yang kami kembangkan sudah dilengkapi konfigurasi teknis SEO lengkap: sitemap.xml, robots.txt, metadata terstruktur, OpenGraph media sosial, dan didaftarkan langsung ke Google Search Console agar dapat terindeks dengan cepat pada hasil penelusuran lokal.",
  },
];

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Halo Laxstudio Dev, saya tertarik konsultasi jasa pembuatan website / aplikasi di Cirebon. Bisa minta informasi estimasi dan paket layanannya?"
);
const WHATSAPP_URL = `https://wa.me/6287894380774?text=${WHATSAPP_MESSAGE}`;

export default function JasaWebsiteCirebonPage() {
  return (
    <div className="relative flex-1 flex flex-col">
      <LocalBusinessJsonLd
        name="Laxstudio Dev - Jasa Pembuatan Website & Aplikasi Cirebon"
        description="Jasa pembuatan website dan aplikasi web di Cirebon, Sedong, dan Ciayumajakuning oleh Laxstudio Dev. Solusi UMKM, company profile, kasir POS, dan ERP."
        url={`${SITE_URL}/jasa-pembuatan-website-cirebon`}
      />
      <FAQPageJsonLd mainEntity={FAQS} />
      <BreadcrumbListJsonLd
        items={[
          { name: "Beranda", url: SITE_URL },
          {
            name: "Jasa Pembuatan Website Cirebon",
            url: `${SITE_URL}/jasa-pembuatan-website-cirebon`,
          },
        ]}
      />

      <section className="pt-16 pb-16 md:pt-20 md:pb-20 border-b border-border-subtle">
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-text-primary leading-[1.15]">
              Jasa pembuatan website dan aplikasi web di Cirebon
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              Laxstudio Dev membantu UMKM, company profile, dan instansi di Cirebon membuat website cepat serta sistem aplikasi kustom (POS, ERP, billing). Basis studio di Sedong, Kabupaten Cirebon.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Button href={WHATSAPP_URL} size="lg" variant="primary" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>Konsultasi via WhatsApp</span>
            </Button>
            <Button href="/store" size="lg" variant="secondary" className="gap-2 group">
              <span>Lihat paket dan harga</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border-subtle">
            {[
              { label: "Keamanan", value: "Clean architecture" },
              { label: "Tampilan", value: "Mobile-first" },
              { label: "Kecepatan", value: "Tepat waktu" },
              { label: "Konsultasi", value: "Tatap muka / online" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-xs text-text-muted">{item.label}</div>
                <div className="text-sm font-medium text-text-primary mt-1">{item.value}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium text-text-primary tracking-tight">
              Layanan pembuatan website dan software
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Dari website bisnis yang mudah ditemukan di Google hingga sistem operasional internal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, idx) => (
              <Card key={idx} className="p-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-surface-elevated border border-border-subtle flex items-center justify-center">
                      {s.icon}
                    </div>
                    <span className="text-xs text-text-muted">{s.badge}</span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-medium text-text-primary leading-snug">
                      {s.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {s.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-border-subtle text-sm text-text-secondary">
                    {s.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-text-muted shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 mt-4 border-t border-border-subtle space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs text-text-muted">Mulai dari</span>
                    <p className="text-sm font-medium text-text-primary font-mono tabular-nums">{s.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button href="/store" variant="secondary" size="sm" className="flex-1">
                      Lihat paket
                    </Button>
                    <a
                      href={`${WHATSAPP_URL}&text=${encodeURIComponent(
                        `Halo Laxstudio Dev, saya tertarik dengan paket ${s.title} (${s.price}). Saya ingin konsultasi rincian fitur dan estimasi biayanya.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg bg-surface-elevated text-text-secondary hover:text-text-primary border border-border-subtle transition-colors duration-150"
                      title="Konsultasi via WhatsApp"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium text-text-primary tracking-tight">
              Melayani Cirebon, Sedong, dan Ciayumajakuning
            </h2>
            <p className="text-text-secondary leading-relaxed text-base">
              Melayani pemilik usaha lokal, UMKM, instansi, yayasan, dan profesional di wilayah berikut:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LOCAL_AREAS.map((area, idx) => (
              <Card key={idx} className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-text-primary font-medium text-sm">
                  <MapPin className="w-3.5 h-3.5 text-text-muted shrink-0" />
                  <span>{area.name}</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {area.desc}
                </p>
              </Card>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-medium text-text-primary">
                Ingin berdiskusi tatap muka?
              </h3>
              <p className="text-sm text-text-secondary">
                Untuk wilayah Cirebon dan Sedong, saya bisa mendatangi lokasi bisnis atau bertemu di tempat yang disepakati.
              </p>
            </div>
            <Button href={WHATSAPP_URL} variant="secondary" size="sm" className="gap-1.5 shrink-0">
              <span>Jadwalkan diskusi</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-b border-border-subtle">
        <Container className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium text-text-primary tracking-tight">
              Pertanyaan yang sering diajukan
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Informasi mengenai alur pemesanan, biaya, dan teknologi jasa pembuatan website di Cirebon.
            </p>
          </div>

          <div className="max-w-3xl lg:max-w-none space-y-3">
            {FAQS.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-border-subtle bg-surface-card transition-colors open:bg-surface-elevated"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-medium text-text-primary text-sm sm:text-base select-none">
                  <span className="flex items-center gap-3 text-left">
                    <HelpCircle className="w-4 h-4 text-text-muted shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className="w-4 h-4 text-text-muted transition-transform duration-150 group-open:rotate-180 shrink-0 ml-4" />
                </summary>
                <div className="px-5 pb-5 text-sm text-text-secondary leading-relaxed border-t border-border-subtle pt-3">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </div>
  );
}
