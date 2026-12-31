import * as React from "react";
import { Link } from "@/components/ui/Link";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowUpRight,
  MessageSquare,
  Phone,
  MapPin,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LiveClock } from "./LiveClock";
import {
  NAV_ROUTES,
  PROJECTS_DATA,
  SOCIAL_LINKS,
} from "@/lib/navigation";

export const Footer: React.FC = () => {
  const getSocialIcon = (name: string) => {
    switch (name) {
      case "GitHub":
        return <Github className="w-4 h-4" />;
      case "LinkedIn":
        return <Linkedin className="w-4 h-4" />;
      case "Twitter / X":
        return <Twitter className="w-4 h-4" />;
      case "Email":
        return <Mail className="w-4 h-4" />;
      case "WhatsApp":
        return <MessageSquare className="w-4 h-4" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <footer className="border-t border-border-subtle bg-surface-ground relative">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />

            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              Laxstudio Dev adalah studio pengembangan web di Cirebon. Website Astro, aplikasi Laravel + Vue, dan produk Next.js untuk UMKM, lembaga, dan bisnis.
            </p>

            <LiveClock />
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-medium text-text-muted">Navigasi</h3>
            <ul className="space-y-2">
              {NAV_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150"
                  >
                    {route.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-medium text-text-muted">Proyek unggulan</h3>
            <ul className="space-y-2.5">
              {PROJECTS_DATA.map((project) => (
                <li key={project.id}>
                  <Link href={project.href} className="block group">
                    <div className="text-sm text-text-primary group-hover:text-text-primary transition-colors duration-150 line-clamp-1">
                      {project.title}
                    </div>
                    <div className="text-xs text-text-muted mt-0.5 flex items-center gap-2">
                      <span>{project.category}</span>
                      <span>·</span>
                      <span className="font-mono">{project.tags[0]}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-medium text-text-muted">Media sosial dan kontak</h3>
            <div className="space-y-1">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2 border-b border-border-subtle/60 text-sm text-text-secondary hover:text-text-primary transition-colors duration-150 group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-text-muted">
                      {getSocialIcon(item.name)}
                    </span>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-mono text-xs text-text-muted">
                    {item.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-subtle grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-start gap-2.5">
            <Mail className="w-4 h-4 text-text-muted mt-0.5 shrink-0" />
            <div>
              <span className="text-text-muted block text-xs">Email</span>
              <a
                href="mailto:laxstudiodev@gmail.com"
                className="text-text-secondary hover:text-text-primary transition-colors duration-150"
              >
                laxstudiodev@gmail.com
              </a>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-text-muted mt-0.5 shrink-0" />
            <div>
              <span className="text-text-muted block text-xs">Telepon / WhatsApp</span>
              <a
                href="https://wa.me/6287894380774"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-text-primary transition-colors duration-150"
              >
                +62 878-9438-0774
              </a>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-text-muted mt-0.5 shrink-0" />
            <div>
              <span className="text-text-muted block text-xs">Alamat usaha</span>
              <span className="text-text-secondary">
                Desa Sedonglor, Kec. Sedong, Kab. Cirebon, Jawa Barat 45189
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div>
            &copy; 2026 <span className="text-text-primary font-medium">Laxstudio Dev</span>. Dibangun dengan Astro dan Tailwind CSS.
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/jasa-pembuatan-website-cirebon"
              className="text-text-muted hover:text-text-primary transition-colors duration-150"
            >
              Jasa pembuatan website Cirebon
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
