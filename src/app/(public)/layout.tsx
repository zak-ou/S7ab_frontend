import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { accessCookie, refreshCookie } from "@/features/auth/cookie-names";

export default async function Layout({ children }: { children: ReactNode }) {
  const session = await cookies();
  return <PublicLayout hasSession={session.has(accessCookie) || session.has(refreshCookie)}>{children}</PublicLayout>;
}
