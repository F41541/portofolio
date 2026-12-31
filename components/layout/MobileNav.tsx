"use client";

import * as React from "react";
import { Link } from "@/components/ui/Link";
import { X, ArrowRight, Send } from "lucide-react";
import { NAV_ROUTES, SOCIAL_LINKS } from "@/lib/navigation";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  pathname?: string;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  onClose,
  pathname = "/",
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerElementRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      triggerElementRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      if (triggerElementRef.current) {
        triggerElementRef.current.focus();
        triggerElementRef.current = null;
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    if (!container) return;

    const getFocusableElements = (): HTMLElement[] => {
      return Array.from(
        container.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true");
    };

    const focusables = getFocusableElements();
    const closeBtn = container.querySelector<HTMLElement>('button[aria-label="Tutup menu navigasi"]');
    if (closeBtn) {
      closeBtn.focus();
    } else if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const elements = getFocusableElements();
        if (elements.length === 0) {
          e.preventDefault();
          return;
        }

        const firstElement = elements[0];
        const lastElement = elements[elements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement || !container.contains(document.activeElement)) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement || !container.contains(document.activeElement)) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 md:hidden flex flex-col bg-surface-ground"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-border-subtle shrink-0">
        <BrandLogo onClick={onClose} />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-text-secondary hover:text-text-primary rounded-lg bg-surface-elevated/70 border border-border-subtle transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
            aria-label="Tutup menu navigasi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-medium text-text-muted px-3 pb-1">
            Menu
          </div>
          {NAV_ROUTES.map((route) => {
            const isActive = pathname === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                onClick={onClose}
                className={cn(
                  "flex items-center justify-between px-3 py-3 rounded-lg text-sm transition-colors duration-150",
                  isActive
                    ? "bg-surface-elevated text-text-primary font-medium"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-elevated/60"
                )}
              >
                <div>
                  <div>{route.name}</div>
                  <div className="text-xs text-text-muted mt-0.5">
                    {route.description}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-text-muted" />
              </Link>
            );
          })}
        </div>

        <div className="pt-2">
          <Button href="/contact" onClick={onClose} variant="primary" size="md" className="w-full gap-2">
            <Send className="w-4 h-4" />
            Kontak Saya
          </Button>
        </div>

        <div className="pt-4 border-t border-border-subtle">
          <div className="text-xs font-medium text-text-muted px-3 pb-2">
            Media sosial dan kontak
          </div>
          <div className="grid grid-cols-2 gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-lg bg-surface-card border border-border-subtle text-xs text-text-secondary hover:text-text-primary hover:border-text-muted/50 transition-colors duration-150"
              >
                <span>{social.name}</span>
                <span className="text-[10px] font-mono text-text-muted">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
