import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, sessionToken } from "@/lib/backend";
import { formatDirhams } from "@/lib/format";
import { catalog } from "@/features/listings/services/catalog";
import { ListingImage } from "@/features/listings/components/ListingImage";
import { listingPhoto } from "@/features/listings/photos";
import { WithdrawButton } from "@/features/listings/components/WithdrawButton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

const filters = [
  { id: "all", label: "Toutes" },
  { id: "ACTIVE", label: "Publiées" },
  { id: "DRAFT", label: "Brouillons" },
  { id: "PAUSED", label: "Retirées" },
  { id: "CLOSED", label: "Clôturées" },
] as const;

const statuses = {
  ACTIVE: { label: "Publiée", tone: "accent" },
  DRAFT: { label: "Brouillon", tone: "warning" },
  PAUSED: { label: "Retirée", tone: "neutral" },
  CLOSED: { label: "Clôturée", tone: "neutral" },
} as const;

export default async function MyListings({ searchParams }: PageProps<"/my-listings">) {
  if (!await sessionToken()) redirect("/login?returnTo=%2Fmy-listings");
  const items = await catalog(true).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?returnTo=%2Fmy-listings");
    throw error;
  });
  const requested = (await searchParams).status;
  const filter = filters.find(entry => entry.id === requested)?.id ?? "all";
  const counts = { all: items.length, ACTIVE: 0, DRAFT: 0, PAUSED: 0, CLOSED: 0 };
  for (const item of items) counts[item.status]++;
  const visible = filter === "all" ? items : items.filter(item => item.status === filter);

  return <section className="space-y-6">
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mes annonces</h1>
        <p className="mt-2 text-sm text-stone-700">Suivez vos publications et mettez vos annonces à jour.</p>
      </div>
      <Button asChild><Link href="/my-listings/new">Publier une annonce</Link></Button>
    </header>

    <div className="overflow-hidden rounded-panel border border-border bg-white">
      <nav aria-label="Filtrer par statut" className="flex flex-wrap gap-1 border-b border-border bg-muted/40 p-2 sm:px-4">
        {filters.map(entry => <Link key={entry.id}
          href={entry.id === "all" ? "/my-listings" : "/my-listings?status=" + entry.id}
          aria-current={filter === entry.id ? "page" : undefined}
          className="inline-flex min-h-11 items-center gap-2 rounded-control border border-transparent px-3 text-sm font-medium hover:bg-white aria-[current=page]:border-border aria-[current=page]:bg-white aria-[current=page]:text-primary">
          {entry.label}<span className="rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums">{counts[entry.id]}</span>
        </Link>)}
      </nav>
      {!visible.length ? <div className="p-5">
        <EmptyState title={items.length ? "Aucune annonce avec ce statut." : "Vous n’avez pas encore créé d’annonce."}
          action={items.length ? <Link className="text-primary underline" href="/my-listings">Voir toutes mes annonces</Link> : undefined} />
      </div> : <ul className="divide-y divide-border">
        {visible.map(item => {
          const photo = item.images?.toSorted((left, right) => left.displayOrder - right.displayOrder)[0];
          const status = statuses[item.status];
          const canEdit = item.status !== "CLOSED";
          return <li key={item.id} className="p-4 sm:p-5">
            <article className="space-y-4">
              <div className="grid min-w-0 items-start gap-4 sm:grid-cols-[8rem_minmax(0,1fr)_auto]">
                <div className="overflow-hidden rounded-control border border-border">
                  <ListingImage image={photo ? listingPhoto(item.id, photo, "Photo de " + item.title) : undefined} />
                </div>
                <div className="min-w-0 space-y-2">
                  <h2 className="break-words text-lg font-semibold">{item.title}</h2>
                  <p className="break-words text-sm text-stone-700">{item.city}{item.neighborhood && " · " + item.neighborhood}</p>
                  <Badge tone={status.tone}>{status.label}</Badge>
                </div>
                <p className="font-semibold tabular-nums sm:text-right">{formatDirhams(item.monthlyBudget)} <span className="text-sm font-normal text-stone-700">/ mois</span></p>
              </div>
              <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                {canEdit && <Button asChild size="sm" variant="secondary">
                  <Link href={"/my-listings/" + item.id + "/edit"}>{item.status === "ACTIVE" ? "Modifier" : "Relire et publier"}</Link>
                </Button>}
                {item.status === "ACTIVE" && <Button asChild size="sm" variant="outline"><Link href={"/listings/" + item.id}>Voir la fiche</Link></Button>}
                <Button asChild size="sm" variant="ghost"><Link href={"/my-listings/" + item.id + "/photos"}>Gérer les photos</Link></Button>
                {item.status === "ACTIVE" && <WithdrawButton id={item.id} title={item.title} size="sm" />}
              </div>
            </article>
          </li>;
        })}
      </ul>}
    </div>
  </section>;
}
