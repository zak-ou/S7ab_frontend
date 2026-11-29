"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { logoutAccount } from "@/features/auth/actions";
import { accountNavigation, activeRoute } from "@/constants/navigation";

export function DashboardHeader() {
  const pathname = usePathname();
  const section = accountNavigation.find(({ href }) => activeRoute(pathname, href));
  const [panel, setPanel] = useState<"notifications" | "user" | null>(null);

  return <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 sm:px-8">
    <p className="text-sm font-semibold text-primary">Espace membre · {section?.label}</p>
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="ghost" aria-haspopup="dialog" onClick={() => setPanel("notifications")}>Notifications</Button>
      <Button variant="outline" aria-haspopup="dialog" onClick={() => setPanel("user")}>
        <Avatar name="Membre" size="sm" /> Mon espace
      </Button>
    </div>
    <Modal open={panel !== null} title={panel === "notifications" ? "Notifications" : "Mon espace"} onClose={() => setPanel(null)}>
      {panel === "notifications" ? <p>Aucune notification dans cet aperçu.</p> :
        <nav aria-label="Menu utilisateur" className="grid gap-1">
          {accountNavigation.filter(({ href }) => href === "/profile" || href === "/settings").map(({ href, label }) =>
            <Link key={href} href={href} onClick={() => setPanel(null)} className="flex min-h-11 items-center rounded-control px-3 text-primary hover:bg-muted">{label}</Link>)}
          <form action={logoutAccount}><Button type="submit" variant="ghost">Me déconnecter</Button></form>
        </nav>}
    </Modal>
  </header>;
}
