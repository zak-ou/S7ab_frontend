import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BackendError, memberApi } from "@/lib/backend";
import { Card } from "@/components/ui/Card";
import { ModerationForm } from "@/features/reviews/components/ExperienceForms";
import { pageIndex, type MemberReview, type PageData } from "@/features/reviews/live";

export default async function Page({ searchParams }: PageProps<"/admin/reviews">) {
  const query = await searchParams;
  const filter = query.status === "PUBLISHED" || query.status === "HIDDEN" ? query.status : "PENDING";
  const page = pageIndex(query.page);
  const url = (index: number, status = filter) => "?status=" + status + "&page=" + index;
  const response = await memberApi("/admin/reviews" + url(page)).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=reviews");
    if (error instanceof BackendError && error.status === 403) notFound();
    throw error;
  });
  const result: PageData<MemberReview> = await response.json();
  if (page && page >= result.totalPages) redirect("/admin/reviews" + url(0));
  return <section className="max-w-3xl space-y-5">
    <h1 className="text-3xl font-bold">Modération des avis</h1>
    <nav aria-label="Statuts" className="flex gap-4">
      {([["PENDING", "En attente"], ["PUBLISHED", "Publiés"], ["HIDDEN", "Masqués"]] as const)
        .map(([status, label]) => <Link aria-current={status === filter ? "page" : undefined} className="underline" key={status} href={url(0, status)}>{label}</Link>)}
    </nav>
    {!result.items.length && <p>Aucun avis dans cette file.</p>}
    {result.items.map(item => <Card key={item.id} className="space-y-3 p-5">
      <p className="font-semibold">{item.rating} / 5</p>
      <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{item.comment ?? "Sans commentaire"}</p>
      <ModerationForm id={item.id} status={item.status} />
    </Card>)}
    <nav aria-label="Pages des avis" className="flex gap-4">
      {page > 0 && <Link className="underline" href={url(page - 1)}>Précédente</Link>}
      {page + 1 < result.totalPages && <Link className="underline" href={url(page + 1)}>Suivante</Link>}
    </nav>
  </section>;
}
