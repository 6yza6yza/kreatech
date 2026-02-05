import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "success";
  className?: string;
  pulse?: boolean;
}

export function Badge({
  children,
  variant = "default",
  className,
  pulse,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider",
        variant === "default" &&
          "bg-bg-secondary border border-border-subtle text-text-secondary",
        variant === "outline" && "border border-border text-text-muted",
        variant === "success" &&
          "bg-success/10 border border-success/20 text-success",
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
        </span>
      )}
      {children}
    </span>
  );
}
