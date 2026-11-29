import type { ReactNode } from "react";
import { NotificationsProvider } from "@/features/notifications/useNotifications";
import { Navbar } from "@/components/layout/Navbar";
import { DashboardHeader } from "@/components/layout/DashboardHeader";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <NotificationsProvider><div className="min-h-dvh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <a className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3" href="#account-content">Aller au contenu</a>
      <Navbar area="account" />
      <div className="min-w-0">
        <DashboardHeader />
        <main id="account-content" className="mx-auto w-full max-w-shell px-4 py-8 sm:px-8 lg:py-12">{children}</main>
      </div>
    </div></NotificationsProvider>
  );
}
