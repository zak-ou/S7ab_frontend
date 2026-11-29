"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { badgeCount } from "../model";
import { useNotifications } from "../useNotifications";
import { NotificationList } from "./NotificationList";

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { count, refreshCount } = useNotifications();
  const label = badgeCount(count);
  return <>
    <Button variant="ghost" aria-haspopup="dialog" aria-label={count ? `Notifications · ${count} non lues` : "Notifications"}
      onClick={() => { setOpen(true); void refreshCount(); }}>
      <span aria-hidden="true">🔔</span><span className="hidden sm:inline">Notifications</span>
      {label && <span aria-hidden="true" className="rounded-full bg-primary px-2 py-0.5 text-xs text-white">{label}</span>}
    </Button>
    <Modal title="Notifications" open={open} onClose={() => setOpen(false)}>
      {open && <NotificationList preview onNavigate={() => setOpen(false)} />}
      <Link className="mt-4 inline-block text-primary underline" href="/notifications" onClick={() => setOpen(false)}>Voir toutes les notifications</Link>
    </Modal>
  </>;
}
