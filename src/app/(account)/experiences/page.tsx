import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, memberApi, sessionToken } from "@/lib/backend";
import { Card } from "@/components/ui/Card";
import { ExperienceActions, ReviewForm } from "@/features/reviews/components/ExperienceForms";
import { pageIndex, type Experience, type MemberReview, type PageData } from "@/features/reviews/live";

const labels = { PENDING_CONFIRMATION: "Confirmation de la période en attente", CONFIRMED: "Période confirmée",
  COMPLETED: "Colocation terminée", CANCELLED: "Expérience annulée" };
const reviews = { PENDING: "En modération", PUBLISHED: "Publié", HIDDEN: "Masqué" };

async function sentReviews() {
  const sent = new Map<string, MemberReview>();
  for (let page = 0; ; page++) {
    const result: PageData<MemberReview> = await (await memberApi("/users/me/reviews?size=100&page=" + page)).json();
    for (const review of result.items) sent.set(review.experienceId, review);
    if (page + 1 >= result.totalPages) return sent;
  }
}

export default async function Page({ searchParams }: PageProps<"/experiences">) {
  const page = pageIndex((await searchParams).page);
  const [response, sent] = await Promise.all([memberApi("/roommate-experiences?page=" + page), sentReviews()]).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login?next=experiences");
    throw error;
  });
  const result: PageData<Experience> = await response.json();
  // Spring has already validated this session. The subject only selects the UI for this participant.
  const token = await sessionToken();
  const { sub }: { sub: string } = JSON.parse(Buffer.from(token!.split(".")[1], "base64url").toString());
  if (page && page >= result.totalPages) redirect("/experiences");
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "UTC" }).format(new Date());
  return <section className="max-w-3xl space-y-5">
    <h1 className="text-3xl font-bold">Mes colocations</h1>
    {!result.items.length && <p>Vous pouvez inviter un ancien colocataire depuis une <Link className="underline" href="/messages">conversation</Link>.</p>}
    {result.items.map(item => {
      const first = sub === item.firstParticipantId;
      const other = first ? item.secondParticipantId : item.firstParticipantId;
      const confirmed = first ? item.firstConfirmedAt : item.secondConfirmedAt;
      const completed = first ? item.firstCompletedAt : item.secondCompletedAt;
      const command = item.status === "PENDING_CONFIRMATION" && !confirmed ? "confirm" :
        item.status === "CONFIRMED" && !completed && today >= item.endDate ? "complete" : undefined;
      const review = sent.get(item.id);
      return <Card key={item.id} className="space-y-4 p-5">
        <h2 className="text-lg font-semibold">{labels[item.status]}</h2>
        <p>Du {item.startDate} au {item.endDate}</p>
        <Link className="text-primary underline" href={"/users/" + other}>Voir le profil du colocataire</Link>
        <ExperienceActions id={item.id} command={command} cancel={item.status === "PENDING_CONFIRMATION" || item.status === "CONFIRMED"} />
        {item.status === "CONFIRMED" && completed && <p>En attente de la confirmation de fin de l’autre colocataire.</p>}
        {item.status === "COMPLETED" && (review
          ? <p>Avis envoyé · {reviews[review.status]}</p> : <ReviewForm target={other} experience={item.id} />)}
      </Card>;
    })}
    <nav aria-label="Pages des expériences" className="flex gap-4">
      {page > 0 && <Link className="underline" href={"?page=" + (page - 1)}>Précédente</Link>}
      {page + 1 < result.totalPages && <Link className="underline" href={"?page=" + (page + 1)}>Suivante</Link>}
    </nav>
  </section>;
}
