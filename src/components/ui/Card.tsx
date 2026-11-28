import type { ComponentPropsWithoutRef } from "react";

type CardProps = ComponentPropsWithoutRef<"article">;

export function Card({ className = "", ...props }: CardProps) {
  return <article {...props} className={`rounded-panel border border-border bg-white shadow-panel ${className}`} />;
}
