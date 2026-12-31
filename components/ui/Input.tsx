import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    const isInvalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex w-full min-h-[44px] bg-surface-ground border border-border-subtle focus:ring-2 focus:ring-accent-emerald/30 text-text-primary placeholder:text-text-muted rounded-lg px-3.5 py-2.5 outline-none transition-colors duration-fast ease-spring-natural text-sm disabled:cursor-not-allowed disabled:opacity-50",
          isInvalid && "border-red-500/80 focus:border-red-500 focus:ring-red-500/30",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
