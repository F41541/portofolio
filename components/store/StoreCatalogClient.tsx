"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  CheckCircle2,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Clock,
  FileText,
  RotateCcw,
  MessageSquare,
} from "lucide-react";
const WHATSAPP_NUMBER = "6287894380774";

export interface StoreServiceItem {
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  features: string[];
  badge: string;
  tier?: string;
  stack?: string;
  isStartingFrom?: boolean;
  isPopular?: boolean;
}

interface StoreCatalogClientProps {
  services: StoreServiceItem[];
}

export const StoreCatalogClient: React.FC<StoreCatalogClientProps> = ({
  services,
}) => {
  const getOrderUrl = (service: StoreServiceItem) => {
    const message = `Halo Laxstudio Dev, saya ingin memesan paket ${service.title} (Mulai Rp ${service.price.toLocaleString("id-ID")}). Mohon informasi langkah pemesanan selanjutnya.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {services.map((service) => {
          const formattedPrice = `Rp ${service.price.toLocaleString("id-ID")}`;
          return (
            <Card
              key={service.id}
              className="p-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-text-muted truncate">
                    {service.category}
                  </span>
                  {service.isPopular && (
                    <Badge variant="emerald">Paling dipilih</Badge>
                  )}
                </div>

                <div>
                  <h2 className="text-base font-medium text-text-primary leading-snug">
                    {service.title}
                  </h2>
                  <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {service.stack && (
                  <p className="text-xs text-text-secondary font-mono leading-relaxed">
                    {service.stack}
                  </p>
                )}

                <div className="py-3 border-y border-border-subtle flex items-baseline justify-between gap-2">
                  <span className="text-xs text-text-muted">Mulai dari</span>
                  <span className="text-base font-medium text-text-primary font-mono tabular-nums tracking-tight">
                    {formattedPrice}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-text-muted">Termasuk</div>
                  {service.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-sm text-text-secondary leading-snug"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-text-muted mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-text-muted leading-relaxed">
                  Biaya akhir menyesuaikan kompleksitas modul dan kebutuhan bisnis Anda.
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-border-subtle space-y-2">
                <Button
                  href={getOrderUrl(service)}
                  variant={service.isPopular ? "primary" : "secondary"}
                  size="md"
                  className="w-full gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Pesan via WhatsApp</span>
                </Button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Halo Laxstudio Dev, saya tertarik dengan paket ${service.title} (Mulai Rp ${service.price.toLocaleString("id-ID")}). Saya ingin konsultasi kebutuhan fitur kustom.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full gap-1.5 px-3 py-2 text-xs font-medium rounded-lg text-text-secondary hover:text-text-primary transition-colors duration-150"
                >
                  <span>Tanya ruang lingkup kustom</span>
                </a>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="mt-12 p-6 sm:p-8 rounded-2xl space-y-6">
        <div className="flex items-start gap-3 border-b border-border-subtle pb-5">
          <ShieldCheck className="w-5 h-5 text-text-muted mt-0.5 shrink-0" />
          <div>
            <h3 className="text-base font-medium text-text-primary">
              Kontak resmi Laxstudio Dev
            </h3>
            <p className="text-sm text-text-muted mt-1">
              Saluran korespondensi, konsultasi, dan pemesanan layanan via WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 text-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </div>
            <a
              href="mailto:laxstudiodev@gmail.com"
              className="text-text-primary hover:text-text-secondary transition-colors duration-150 font-medium block break-all"
            >
              laxstudiodev@gmail.com
            </a>
            <p className="text-xs text-text-muted">Balasan kurang dari 24 jam</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <Phone className="w-3.5 h-3.5" />
              <span>Telepon / WhatsApp</span>
            </div>
            <a
              href="https://wa.me/6287894380774"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary hover:text-text-secondary transition-colors duration-150 font-medium block font-mono"
            >
              +62 878-9438-0774
            </a>
            <p className="text-xs text-text-muted">WhatsApp dan panggilan</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <MapPin className="w-3.5 h-3.5" />
              <span>Alamat usaha</span>
            </div>
            <p className="text-text-primary leading-snug">
              Desa Sedonglor, Kec. Sedong, Kab. Cirebon, Jawa Barat 45189
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>Jam operasional</span>
            </div>
            <p className="text-text-primary leading-snug font-medium">
              Senin – Jumat, 08.30 – 17.00 WIB
            </p>
            <p className="text-xs text-text-muted">Sabtu dan Minggu dengan janji temu</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-border-subtle text-sm">
          <div className="space-y-1.5">
            <div className="font-medium text-text-primary flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-text-muted" />
              Syarat dan ketentuan layanan
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Seluruh pemesanan dilakukan melalui konsultasi dan konfirmasi resmi via WhatsApp. Pengerjaan proyek dimulai setelah kesepakatan lingkup, biaya, dan jadwal disetujui bersama.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-medium text-text-primary flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-text-muted" />
              Pembatalan dan pengembalian dana
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Pembatalan pesanan dapat diajukan dalam waktu 24 jam sebelum pengerjaan dimulai dengan menghubungi kontak resmi via WhatsApp. Pengembalian dana diproses sesuai kesepakatan kedua belah pihak.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
};
