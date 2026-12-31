# Laxstudio Dev — Website Layanan & Penarik Pelanggan

Situs resmi **Laxstudio Dev**, studio pengembangan website dan aplikasi web di Cirebon. Situs ini dirancang sebagai halaman penarik pelanggan (lead generation): menampilkan layanan, harga awal, bukti proyek nyata, alur kerja, dan CTA konsultasi via **WhatsApp**. Dibangun dengan **Astro (static site generation)**, **React islands**, dan **Tailwind CSS** — tanpa payment gateway dan tanpa database.

---

## Laxstudio Dev Tech Stack Playbook

Arsitektur dan standarisasi rekayasa perangkat lunak Laxstudio Dev didefinisikan secara komprehensif pada dokumen [LAXSTUDIO_STACK_PLAYBOOK.md](./LAXSTUDIO_STACK_PLAYBOOK.md):
- **Tier 1 (WEBSITE):** Astro 4/5 + Keystatic CMS + Tailwind CSS (Landing page, Company Profile, UMKM, Local SEO).
- **Tier 2 (WEB APPLICATION):** Next.js 16 + React 19 + Prisma ORM + shadcn/ui (SaaS MVP, Interactive Apps, Dashboards).
- **Tier 3 (BUSINESS SYSTEM):** Laravel 11/12 + Vue 3 + Inertia.js v2 + Hybrid Tenancy (ERP, Stok Multi-Cabang, POS Kasir, Finance).
- **Care Plan:** Managed Linux VPS (Coolify / Docker), Uptime 99.9% SLA, & Pemeliharaan Berkelanjutan.

---

## Fitur Utama

- **Katalog Layanan & Harga (`/store`)**: Paket layanan Laxstudio Dev dengan harga awal. Tombol pemesanan membuka WhatsApp dengan pesan berisi nama paket & harga.
- **Studi Kasus Proyek (`/projects`)**: Empat proyek nyata (ERP SaaS UMKM, Keuangan TK Pertiwi Panongan, Bimbel AHE Unit Panongan, Landing Page Pesegi.id) berbasis file Markdown/MDX di `content/projects`, lengkap dengan screenshot aplikasi dan filter pencarian interaktif.
- **Halaman CTA WhatsApp**: Seluruh jalur konsultasi, pemesanan, dan cek status pesanan (`/invoices`) diarahkan ke WhatsApp resmi `+62 878-9438-0774`.
- **SEO & Observability**: `sitemap.xml`, `robots.txt`, structured data JSON-LD, OpenGraph image (`/og-image.png`), dan halaman `404` statis.

---

## Variabel Lingkungan (Environment Variables)

Salin `.env.example` ke `.env.local` (opsional; default sudah memakai URL produksi):

```bash
cp .env.example .env.local
```

| Variabel | Deskripsi | Default / Contoh |
|---|---|---|
| `PUBLIC_SITE_URL` | URL canonical website | `https://laxstudio.my.id` |

---

## Skrip Pengembangan (Development Scripts)

```bash
# Menjalankan server development Astro
npm run dev

# Type-check & diagnostics (Astro check)
npm run lint

# Kompilasi build static ke folder dist/
npm run build

# Preview hasil build secara lokal
npm run preview
```

---

## Struktur Proyek

```text
src/
├── layouts/BaseLayout.astro   # Layout global: head SEO, Navbar, Footer, theme script
├── pages/                     # Route statis (index, about, contact, store, projects, jasa, invoices)
│   ├── projects/[slug].astro  # Halaman studi kasus (getStaticPaths dari content/projects)
│   ├── robots.txt.ts          # Endpoint statis robots.txt
│   └── sitemap.xml.ts         # Endpoint statis sitemap.xml
└── styles/                    # globals.css, tokens.css, spring-tokens.css
components/                    # Komponen React (islands untuk bagian interaktif)
content/projects/              # Konten studi kasus Markdown/MDX
data/                          # Data layanan, tech stack, featured projects
lib/                           # Utilitas & helper konten
public/                        # Aset statis (favicon, og-image, projects/, llms.txt)
```

Deploy cukup mengunggah hasil `npm run build` dari folder `dist/` ke hosting statis (Vercel, Netlify, Cloudflare Pages, Nginx, dsb).
