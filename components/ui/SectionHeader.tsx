import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
  glitch?: boolean;
  scramble?: boolean;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" && "text-center",
        className,
      )}
    >
      {badge && (
        <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-accent mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.045em] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-muted text-base leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
