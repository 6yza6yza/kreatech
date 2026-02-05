import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-body font-semibold rounded-full transition-all duration-300",
          // Variants
          variant === "primary" &&
            "bg-accent hover:bg-accent-hover text-white hover:glow-accent",
          variant === "secondary" &&
            "border border-border hover:border-accent text-text-primary hover:text-accent",
          variant === "ghost" &&
            "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary",
          // Sizes
          size === "sm" && "px-4 py-2 text-xs uppercase tracking-wider",
          size === "md" && "px-6 py-3 text-sm uppercase tracking-wider",
          size === "lg" && "px-8 py-4 text-base",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
