import type { ComponentPropsWithoutRef } from "react";

const variants = {
  neutral: "bg-muted text-foreground",
  success: "bg-success/10 text-foreground",
  warning: "bg-accent/30 text-foreground",
  danger: "bg-destructive/10 text-foreground",
  info: "bg-info/10 text-info",
};
type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: keyof typeof variants;
  tone?: "neutral" | "accent" | "warning";
};

export function Badge({ variant, tone = "neutral", className = "", ...props }: BadgeProps) {
  const style = variants[variant ?? (tone === "accent" ? "success" : tone)];
  return <span {...props} className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-sm font-medium ${style} ${className}`} />;
}
