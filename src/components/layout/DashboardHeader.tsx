"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { NotificationBell } from "@/features/notifications/components/NotificationBell";
import { logoutAccount } from "@/features/auth/actions";
import { accountNavigation, activeRoute } from "@/constants/navigation";

export function DashboardHeader() {
  const pathname = usePathname();
  const section = accountNavigation.find(({ href }) => activeRoute(pathname, href));
  const [open, setOpen] = useState(false);

  return <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 sm:px-8">
    <p className="text-sm font-semibold text-primary">Espace membre · {section?.label}</p>
    <div className="flex flex-wrap items-center gap-2">
      <NotificationBell />
      <Button variant="outline" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Avatar name="Membre" size="sm" /> Mon espace
      </Button>
    </div>
    <Modal open={open} title="Mon espace" onClose={() => setOpen(false)}>
        <nav aria-label="Menu utilisateur" className="grid gap-1">
          {accountNavigation.filter(({ href }) => href === "/profile" || href === "/settings").map(({ href, label }) =>
            <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded-control px-3 text-primary hover:bg-muted">{label}</Link>)}
          <form action={logoutAccount}><Button type="submit" variant="ghost">Me déconnecter</Button></form>
        </nav>
    </Modal>
  </header>;
}
