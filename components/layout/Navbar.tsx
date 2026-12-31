"use client";

import * as React from "react";
import { Link } from "@/components/ui/Link";
import { Menu, Send } from "lucide-react";
import { NAV_ROUTES } from "@/lib/navigation";
import { MobileNav } from "./MobileNav";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

interface NavbarProps {
  pathname?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ pathname = "/" }) => {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const handleCloseMobileNav = React.useCallback(() => {
    setMobileNavOpen(false);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-surface-ground/95 border-b border-border-subtle">
        <Container className="h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo subtitle="Full-Stack Web Developer" />
          </div>

          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Navigasi Utama"
          >
            {NAV_ROUTES.map((route) => {
              const isActive =
                route.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(route.href);

              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm transition-colors duration-150",
                    isActive
                      ? "text-text-primary font-medium bg-surface-elevated"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface-elevated/60"
                  )}
                >
                  {route.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <div className="hidden sm:block">
              <Button href="/contact" variant="primary" size="sm" className="gap-1.5">
                <Send className="w-3.5 h-3.5" />
                <span>Kontak Saya</span>
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-text-secondary hover:text-text-primary rounded-lg bg-surface-elevated/70 border border-border-subtle transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </Container>
      </header>

      {mobileNavOpen && (
        <MobileNav
          isOpen={mobileNavOpen}
          onClose={handleCloseMobileNav}
          pathname={pathname}
        />
      )}
    </>
  );
};
