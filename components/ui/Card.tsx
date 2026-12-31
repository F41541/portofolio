import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverGlow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-surface-card border border-border-subtle rounded-2xl transition-colors duration-150 ease-spring-smooth shadow-sm",
          hoverGlow && "hover:border-text-muted/40",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";
