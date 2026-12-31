import * as React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SERVICES } from "@/data/store-services";
import {
  ArrowRight,
  Check,
  MessageSquare,
  X,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/6287894380774?text=" +
  encodeURIComponent(
    "Halo Laxstudio Dev, saya ingin konsultasi pembuatan website atau aplikasi untuk bisnis saya."
  );

const problems = [
  "Website hanya jadi brosur, jarang diperbarui dan sulit ditemukan di Google",
  "Calon pelanggan bingung harus menghubungi ke mana",
  "Pencatatan pesanan, stok, atau keuangan masih manual dan tercecer",
  "Aplikasi lama tidak bisa diubah mengikuti alur bisnis",
];

const solutions = [
  "Website cepat dan teroptimasi SEO lokal untuk kata kunci yang dicari pelanggan",
  "Tombol WhatsApp dan alur konsultasi yang jelas di setiap halaman",
  "Aplikasi yang mengikuti alur kerja tim Anda, bukan sebaliknya",
  "Kode, aset, dan dokumentasi diserahkan ke Anda setelah proyek selesai",
];

const steps = [
  {
    number: "01",
    title: "Konsultasi via WhatsApp",
    desc: "Ceritakan kebutuhan, masalah yang mau diselesaikan, dan target waktu. Saya bantu petakan lingkupnya.",
  },
  {
    number: "02",
    title: "Proposal dan estimasi",
    desc: "Anda menerima rincian fitur, estimasi biaya, dan jadwal pengerjaan sebelum ada komitmen.",
  },
  {
    number: "03",
    title: "Desain dan pengembangan",
    desc: "Progres dikabarkan berkala. Anda bisa melihat hasilnya di lingkungan uji sebelum rilis.",
  },
  {
    number: "04",
    title: "Rilis dan pendampingan",
    desc: "Situs atau aplikasi online, kode dan aset diserahkan, plus panduan penggunaan untuk tim Anda.",
  },
];

const reasons = [
  {
    title: "Dikerjakan langsung",
    desc: "Komunikasi dan pengerjaan langsung dengan developer, bukan diteruskan ke pihak ketiga.",
  },
  {
    title: "Harga awal jelas",
    desc: "Paket mulai dari harga yang tertera di katalog. Rincian biaya disepakati sebelum mulai.",
  },
  {
    title: "Fokus hasil bisnis",
    desc: "Yang diukur bukan hanya tampilan, tapi kemudahan calon pelanggan menghubungi dan bertransaksi.",
  },
  {
    title: "Kode dan aset milik Anda",
    desc: "Kode sumber, domain, dan aset diserahkan. Tidak ada penguncian ke vendor tertentu.",
  },
];

const faqs = [
  {
    q: "Berapa estimasi biaya membuat website atau aplikasi?",
    a: "Website profil dan UMKM mulai dari Rp 500.000, toko online mulai dari Rp 1.200.000, aplikasi web interaktif mulai dari Rp 2.500.000, dan sistem bisnis seperti ERP atau POS mulai dari Rp 3.500.000. Biaya akhir menyesuaikan fitur dan kompleksitas alur kerja. Konsultasi awal gratis via WhatsApp.",
  },
  {
    q: "Berapa lama pengerjaan?",
    a: "Landing page atau website profil biasanya 3–7 hari kerja. Aplikasi web atau sistem bisnis kustom sekitar 2–4 minggu tergantung jumlah modul dan kecepatan feedback dari tim Anda.",
  },
  {
    q: "Apakah kode dan aset diserahkan ke klien?",
    a: "Ya. Setelah proyek selesai, kode sumber, aset desain, dan panduan penggunaan diserahkan. Domain dan hosting bisa atas nama Anda sendiri.",
  },
  {
    q: "Apakah melayani klien di luar Cirebon?",
    a: "Basis studio di Sedong, Kabupaten Cirebon, melayani Cirebon, Indramayu, Majalengka, Kuningan, dan seluruh Indonesia secara online.",
  },
  {
    q: "Bagaimana cara mulai?",
    a: "Kirim pesan via WhatsApp atau isi formulir kontak. Ceritakan kebutuhan singkatnya; saya balas dengan pertanyaan lanjutan dan estimasi awal pada hari kerja.",
  },
];

export function ProblemSolutionSection() {
  return (
    <section className="py-16 md:py-20 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
            Website yang bekerja untuk bisnis Anda
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Bukan sekadar ada di internet. Website dan aplikasi yang kami bangun diarahkan untuk mendatangkan calon pelanggan dan merapikan operasional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card className="p-6 space-y-4">
            <h3 className="text-base font-medium text-text-primary">
              Sering terjadi pada bisnis
            </h3>
            <ul className="space-y-3">
              {problems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed">
                  <X className="w-4 h-4 text-text-muted mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 space-y-4">
            <h3 className="text-base font-medium text-text-primary">
              Yang Laxstudio Dev bangun
            </h3>
            <ul className="space-y-3">
              {solutions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-text-primary leading-relaxed">
                  <Check className="w-4 h-4 text-accent-emerald mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </section>
  );
}

export function PackagesPreview() {
  return (
    <section className="py-16 md:py-20 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Paket layanan
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Harga awal transparan untuk kebutuhan yang paling sering dipesan. Semua paket bisa disesuaikan dengan alur bisnis Anda.
            </p>
          </div>
          <Button href="/store" variant="secondary" size="md" className="gap-2 shrink-0">
            <span>Lihat detail paket</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface-card divide-y divide-border-subtle">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-medium text-text-primary">
                    {service.title}
                  </h3>
                  {service.isPopular && (
                    <span className="text-xs text-text-muted">Paling dipilih</span>
                  )}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
                  {service.description}
                </p>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                <div className="text-left sm:text-right">
                  <div className="text-xs text-text-muted">Mulai dari</div>
                  <div className="text-base font-medium text-text-primary font-mono tabular-nums">
                    Rp {service.price.toLocaleString("id-ID")}
                  </div>
                </div>
                <Button href={`/store#${service.id}`} variant="secondary" size="sm">
                  Detail
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="py-16 md:py-20 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
            Cara kerja sama
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Empat langkah dari konsultasi pertama sampai website atau aplikasi Anda online.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div key={step.number} className="space-y-2">
              <div className="font-mono text-xs text-text-muted">{step.number}</div>
              <h3 className="text-base font-medium text-text-primary">{step.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhySection() {
  return (
    <section className="py-16 md:py-20 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
            Kenapa Laxstudio Dev
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Studio kecil yang fokus pada hasil kerja yang bisa dipakai jangka panjang.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((reason) => (
            <Card key={reason.title} className="p-5 space-y-2">
              <h3 className="text-base font-medium text-text-primary">{reason.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{reason.desc}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="py-16 md:py-20 border-b border-border-subtle">
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Biaya, waktu pengerjaan, dan cara memulai proyek.
          </p>
        </div>

        <div className="max-w-3xl lg:max-w-none space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-border-subtle bg-surface-card transition-colors open:bg-surface-elevated"
            >
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-medium text-text-primary text-sm sm:text-base select-none">
                <span>{faq.q}</span>
                <span className="text-text-muted ml-4 group-open:rotate-45 transition-transform duration-150 text-lg leading-none">
                  +
                </span>
              </summary>
              <div className="px-5 pb-5 text-sm text-text-secondary leading-relaxed border-t border-border-subtle pt-3">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function HomeWhatsappCta() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="rounded-2xl border border-border-subtle bg-surface-card p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Siap mulai proyek Anda?
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Konsultasi awal gratis. Ceritakan kebutuhan website atau aplikasi Anda, dan dapatkan estimasi biaya serta jadwal pengerjaan via WhatsApp.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button href={WHATSAPP_URL} variant="primary" size="lg" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              <span>Konsultasi via WhatsApp</span>
            </Button>
            <Button href="/contact" variant="secondary" size="lg" className="gap-2">
              <span>Kirim brief proyek</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
