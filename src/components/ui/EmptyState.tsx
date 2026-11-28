import type { ReactNode } from "react";

export function EmptyState({ title, description, action }: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="w-full rounded-2xl border border-dashed border-stone-300 bg-white p-6">
      <p className="font-semibold">{title}</p>
      {description && <p className="mt-2 text-sm text-stone-700">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
