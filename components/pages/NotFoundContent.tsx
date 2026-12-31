import { Compass, ArrowLeft, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16">
      <Container>
        <div className="max-w-lg mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-text-muted font-mono text-sm">
            <Compass className="w-4 h-4" />
            <span>404</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-text-primary">
              Halaman tidak ditemukan
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed">
              Halaman yang Anda tuju tidak tersedia. Kemungkinan tautan sudah berubah atau URL yang diketikkan keliru.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button href="/" variant="primary" size="md" className="gap-2">
              <Home className="w-4 h-4" />
              <span>Kembali ke beranda</span>
            </Button>

            <Button href="/projects" variant="secondary" size="md" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Lihat semua proyek</span>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
