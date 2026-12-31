import * as React from "react";
import { Link } from "@/components/ui/Link";
import { cn } from "@/lib/utils";

export interface BrandLogoProps {
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md";
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  onClick,
  className,
  size = "md",
  subtitle,
}) => {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald rounded-lg",
        className
      )}
      aria-label="Laxstudio Dev - Beranda"
    >
      <div
        className={cn(
          "font-mono font-medium tracking-tight text-text-primary bg-surface-elevated rounded-md border border-border-subtle group-hover:border-text-muted/50 transition-colors duration-150",
          size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1"
        )}
      >
        LS
      </div>
      {subtitle ? (
        <div className="flex flex-col">
          <span className="font-semibold text-text-primary text-base leading-tight">
            Laxstudio Dev
          </span>
          <span className="text-[11px] text-text-muted leading-none hidden sm:inline-block">
            {subtitle}
          </span>
        </div>
      ) : (
        <span
          className={cn(
            "font-semibold text-text-primary",
            size === "sm" ? "text-sm" : "text-base"
          )}
        >
          Laxstudio Dev
        </span>
      )}
    </Link>
  );
};
