import * as React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const WHATSAPP_URL =
  "https://wa.me/6287894380774?text=" +
  encodeURIComponent(
    "Halo Laxstudio Dev, saya ingin mendiskusikan pembuatan website atau aplikasi web untuk bisnis saya."
  );

export const ContactCta: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 border-t border-border-subtle">
      <Container>
        <div className="rounded-2xl border border-border-subtle bg-surface-card p-8 sm:p-10 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
                Punya proyek yang ingin dikerjakan?
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Ceritakan kebutuhan website, aplikasi, atau sistem bisnis Anda. Saya bantu petakan lingkup, estimasi waktu, dan biayanya.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Button
                href={WHATSAPP_URL}
                size="lg"
                variant="primary"
                className="gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi via WhatsApp</span>
              </Button>
              <Button
                href="/contact"
                size="lg"
                variant="secondary"
                className="gap-2 group"
              >
                <span>Kirim brief proyek</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
