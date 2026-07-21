import { cn } from "@/lib/utils";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  as?: "div" | "section" | "article";
};

export function GlassPanel({
  children,
  className,
  strong,
  as: Tag = "div",
}: GlassPanelProps) {
  return (
    <Tag className={cn(strong ? "glass-strong" : "glass", "rounded-2xl", className)}>
      {children}
    </Tag>
  );
}
