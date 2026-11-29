import Link from "next/link";
import { redirect } from "next/navigation";
import { BackendError, sessionToken } from "@/lib/backend";
import { logoutAccount } from "@/features/auth/actions";
import { catalog } from "@/features/listings/services/catalog";
import { WithdrawButton } from "@/features/listings/components/WithdrawButton";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";

const labels = { DRAFT: "Brouillon", PAUSED: "Retirée", ACTIVE: "Publiée", CLOSED: "Clôturée" };
export default async function MyListings() {
  if (!await sessionToken()) redirect("/login");
  const items = await catalog(true).catch(error => {
    if (error instanceof BackendError && error.status === 401) redirect("/login");
    throw error;
  });
  return <section className="space-y-6">
    <h1 className="text-3xl font-bold">Mes annonces</h1>
    <div className="flex flex-wrap gap-3"><Button asChild><Link href="/my-listings/new">Publier une annonce</Link></Button>
      <form action={logoutAccount}><Button variant="outline" type="submit">Me déconnecter</Button></form></div>
    {!items.length && <EmptyState title="Vous n’avez pas encore publié d’annonce." />}
    {items.map(item => <Card key={item.id} className="space-y-3 p-5">
      <h2 className="break-words text-xl font-semibold">{item.title}</h2>
      <p>{labels[item.status]} · {item.city} · {item.monthlyBudget} DH / mois</p>
      <div className="flex flex-wrap gap-3">
        {item.status === "ACTIVE" && <Button asChild variant="outline"><Link href={"/listings/" + item.id}>Voir la fiche</Link></Button>}
        {item.status !== "CLOSED" && <Button asChild variant="secondary"><Link href={"/my-listings/" + item.id + "/edit"}>
          {item.status === "ACTIVE" ? "Modifier" : "Relire et publier"}</Link></Button>}
        <Button asChild variant="outline"><Link href={"/my-listings/" + item.id + "/photos"}>Gérer les photos</Link></Button>
        {item.status === "ACTIVE" && <WithdrawButton id={item.id} title={item.title} />}
      </div></Card>)}
  </section>;
}
