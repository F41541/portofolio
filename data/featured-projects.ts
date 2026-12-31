export interface FeaturedProject {
  id: string;
  title: string;
  description: string;
  slug: string;
  category: string;
  status: string;
  highlights: string[];
  stats: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  spec: {
    stack: string;
    database: string;
    role: string;
    meta: string;
  };
  image: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  caseStudyUrl: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "erp-saas-umkm",
    title: "ERP SaaS Multi-Tenant UMKM",
    description:
      "Platform ERP multi-tenant untuk UMKM: master data dan konversi satuan, resep BOM dengan HPP otomatis, produksi, gudang, purchase order, dan POS kasir.",
    slug: "erp-saas-umkm",
    category: "Full-Stack",
    status: "Produksi",
    highlights: [
      "Isolasi data tiap tenant lewat subdomain dengan stancl/tenancy",
      "Resep BOM menghitung HPP otomatis dan memotong bahan saat produksi",
      "POS dengan phantom BOM untuk produk loose tea dan katalog API publik",
    ],
    stats: [
      { label: "Arsitektur", value: "Multi-tenant" },
      { label: "Cakupan", value: "ERP, gudang, POS" },
      { label: "Backend", value: "Laravel 12" },
    ],
    techStack: [
      "Laravel 12",
      "Livewire",
      "Alpine.js",
      "Vue 3",
      "Inertia.js",
      "Tailwind CSS",
      "Stancl Tenancy",
      "MySQL",
    ],
    spec: { stack: "Laravel 12 · Vue 3", database: "MySQL", role: "Full-stack", meta: "modules: 6 · api: publik" },
    image: "/projects/erp-saas-umkm.webp",
    caseStudyUrl: "/projects/erp-saas-umkm",
  },
  {
    id: "keuangan-tk-pertiwi",
    title: "Keuangan & Tabungan TK Pertiwi Panongan",
    description:
      "Aplikasi keuangan dan tabungan siswa untuk TK Pertiwi Panongan: kas masuk dan keluar, tagihan SPP batch, tabungan siswa, serta laporan PDF dan Excel.",
    slug: "keuangan-tk-pertiwi",
    category: "Full-Stack",
    status: "Produksi",
    highlights: [
      "Catatan kas masuk dan keluar dengan void transaksi dan kategori",
      "Tabungan siswa: setor, tarik, buku tabungan, dan biaya admin",
      "Generate tagihan SPP batch dan ekspor laporan PDF/Excel",
    ],
    stats: [
      { label: "Backend", value: "Laravel 13" },
      { label: "Laporan", value: "PDF & Excel" },
      { label: "Billing", value: "SPP batch" },
    ],
    techStack: [
      "Laravel 13",
      "Livewire",
      "Vue 3",
      "Inertia.js",
      "Tailwind CSS",
      "MySQL",
      "DomPDF",
      "Maatwebsite Excel",
    ],
    spec: { stack: "Laravel 13 · Livewire", database: "MySQL", role: "Full-stack", meta: "modul: kas · tabungan · SPP" },
    image: "/projects/keuangan-tk-pertiwi-1.webp",
    caseStudyUrl: "/projects/keuangan-tk-pertiwi",
  },
  {
    id: "bimbel-ahe-panongan",
    title: "Operasional Bimbel AHE Unit Panongan",
    description:
      "Sistem operasional multi-unit untuk Bimbel AHE Panongan: booking sesi belajar, jadwal rutin, buku harian, kuitansi, honor mentor, dan setoran kas.",
    slug: "bimbel-ahe-panongan",
    category: "Full-Stack",
    status: "Produksi",
    highlights: [
      "Portal terpisah untuk Pemilik, Pengabsen, dan Mentor",
      "Booking sesi belajar lewat tautan publik dengan alur persetujuan",
      "Rekap honor, setoran kas, kuitansi, dan audit log",
    ],
    stats: [
      { label: "Stack", value: "Next.js 16" },
      { label: "Peran", value: "Pemilik, pengabsen, mentor" },
      { label: "Database", value: "PostgreSQL + Prisma" },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "Prisma ORM",
      "PostgreSQL",
      "Tailwind CSS v4",
      "TypeScript",
    ],
    spec: { stack: "Next.js 16 · Prisma", database: "PostgreSQL", role: "Full-stack", meta: "peran: 3 portal · multi-unit" },
    image: "/projects/bimbel-ahe-1.webp",
    caseStudyUrl: "/projects/bimbel-ahe-panongan",
  },
  {
    id: "pesegi-landing-page",
    title: "Landing Page Kontraktor Pesegi.id",
    description:
      "Landing page pesegi.id untuk jasa arsitek dan kontraktor di Cirebon: kalkulator RAB interaktif, portofolio proyek nyata, dan konsultasi via WhatsApp.",
    slug: "pesegi-landing-page",
    category: "Frontend & SPA",
    status: "Produksi",
    highlights: [
      "Kalkulator estimasi biaya bangun (RAB) interaktif",
      "Portofolio proyek 2019–2024 dengan filter kategori",
      "SEO lokal Ciayumajakuning, schema JSON-LD, dan CTA WhatsApp",
    ],
    stats: [
      { label: "Stack", value: "Astro statis" },
      { label: "Estimasi", value: "Kalkulator RAB" },
      { label: "Konversi", value: "CTA WhatsApp" },
    ],
    techStack: ["Astro", "Tailwind CSS", "TypeScript", "Static Site"],
    spec: { stack: "Astro · Tailwind CSS", database: "Static site", role: "Frontend", meta: "kalkulator RAB · SEO lokal" },
    image: "/projects/pesegi-landing.webp",
    liveDemoUrl: "https://pesegi.id",
    caseStudyUrl: "/projects/pesegi-landing-page",
  },
];
