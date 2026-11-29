import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ErrorState } from "@/components/ui/ErrorState";
import { memberApi } from "@/lib/backend";
import { NotificationPreferencesForm } from "./NotificationPreferencesForm";
import type { NotificationPreferences } from "../preferences";

export function NotificationPreferencesLoading() {
  return <Card className="space-y-3 p-5" role="status">
    <h2 className="text-xl font-semibold">Notifications</h2>
    <span className="sr-only">Chargement des préférences</span>
    <div aria-hidden="true" className="h-28 rounded-control bg-muted motion-safe:animate-pulse" />
  </Card>;
}

export async function NotificationPreferencesSection() {
  let initial: NotificationPreferences;
  try {
    initial = await (await memberApi("/notification-preferences")).json();
  } catch {
    return <ErrorState title="Impossible de charger les préférences de notifications"
      action={<Link prefetch={false} href="/session/refresh?returnTo=%2Fsettings" className="underline">Réessayer</Link>} />;
  }
  return <Card className="space-y-3 p-5">
    <h2 className="text-xl font-semibold">Notifications</h2>
    <NotificationPreferencesForm initial={initial} />
  </Card>;
}
