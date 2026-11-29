"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { sessionLink } from "@/features/auth/destination";
import { NotificationError, type Mutation } from "../api";
import { useNotifications, useNotificationPage } from "../useNotifications";
import type { Filter, Notification } from "../model";
import { NotificationFilters } from "./NotificationFilters";
import { NotificationItem } from "./NotificationItem";

export function NotificationContent({ items, error, retry, filter = "all", busy = false, change, open }: {
  items?: Notification[]; error?: Error; retry: () => void; filter?: Filter; busy?: boolean;
  change: (action: Mutation) => void; open: (item: Notification, target: string) => void;
}) {
  if (error) return <ErrorState title={error.message} action={error instanceof NotificationError && error.status === 401
    ? <Link className="underline" href={sessionLink("/session/refresh", "/notifications")}>Renouveler ma session</Link>
    : <Button variant="outline" onClick={retry}>Réessayer</Button>} />;
  if (!items) return <div role="status" className="space-y-2">
    <span className="sr-only">Chargement des notifications</span>
    {[0, 1, 2].map(id => <Card key={id} aria-hidden="true" className="h-20 bg-muted motion-safe:animate-pulse" />)}
  </div>;
  if (!items.length) return <EmptyState title={filter === "unread" ? "Aucune notification non lue" :
    filter === "read" ? "Aucune notification lue" : "Aucune notification à afficher"}
    description="Les nouvelles activités de votre compte apparaîtront ici." />;
  return <ul className="space-y-2">{items.map(item => <li key={item.id}>
    <NotificationItem item={item} busy={busy} change={change} open={open} />
  </li>)}</ul>;
}

export function NotificationList({ preview = false, onNavigate }: { preview?: boolean; onNavigate?: () => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(0);
  const [failure, setFailure] = useState<Error>();
  const { data, error, retry } = useNotificationPage(filter, page);
  const { change, busy, count } = useNotifications();
  const router = useRouter();
  async function apply(action: Mutation, target?: string) {
    setFailure(undefined);
    try {
      const updated = await change(action);
      if (updated && target) { onNavigate?.(); router.push(target); }
    } catch (error) {
      setFailure(error instanceof Error ? error : new Error("Action impossible. Réessayez."));
    }
  }
  function open(item: Notification, target: string) {
    if (!item.read) void apply({ kind: "read", id: item.id }, target);
    else { onNavigate?.(); router.push(target); }
  }
  return <div className="space-y-4">
    {!preview && <div className="flex flex-wrap items-center justify-between gap-3">
      <NotificationFilters value={filter} onChange={value => { setFilter(value); setPage(0); }} />
      <Button disabled={busy || count === 0} variant="outline" onClick={() => void apply({ kind: "read-all" })}>Tout marquer comme lu</Button>
    </div>}
    {failure && <p role="alert" className="text-destructive">{failure.message}
      {failure instanceof NotificationError && failure.status === 401 && <> <Link className="underline" href={sessionLink("/session/refresh", "/notifications")}>Renouveler ma session</Link></>}
    </p>}
    <NotificationContent items={preview ? data?.items.slice(0, 3) : data?.items} error={error} retry={retry} filter={filter}
      busy={busy} change={action => void apply(action)} open={open} />
    {!preview && (page > 0 || data?.hasNext) && <nav aria-label="Pagination des notifications" className="flex flex-wrap items-center gap-3">
      <Button variant="outline" disabled={busy || page === 0} onClick={() => setPage(value => value - 1)}>Précédente</Button>
      <span>Page {page + 1}</span>
      <Button variant="outline" disabled={busy || !data?.hasNext} onClick={() => setPage(value => value + 1)}>Suivante</Button>
    </nav>}
  </div>;
}
