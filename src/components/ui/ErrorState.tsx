import type { ReactNode } from "react";

export function ErrorState({ title, description, action }: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-6 text-red-900">
      <div role="alert">
        <p className="font-semibold">{title}</p>
        {description && <p className="mt-2 text-sm">{description}</p>}
      </div>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
