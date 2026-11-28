import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8">{children}</main>;
}
