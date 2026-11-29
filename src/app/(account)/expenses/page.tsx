import Link from "next/link";
import { CreateHouseholdForm } from "@/features/expenses/components/LedgerForms";
import { ledgerAll } from "@/features/expenses/server";
import type { Household } from "@/features/expenses/model";

export default async function Page() {
  const households = await ledgerAll<Household>("/households");
  return <section className="max-w-3xl space-y-5">
    <h1 className="text-3xl font-bold">Mes dépenses</h1>
    <p>Choisissez un foyer pour consulter ses dépenses et remboursements.</p>
    {!households.length && <p>Vous ne faites partie d’aucun foyer.</p>}
    <ul className="space-y-3">{households.map(item => <li key={item.id}>
      <Link href={"/expenses/" + item.id} className="block break-words rounded-panel border border-border bg-white p-4 font-semibold text-primary hover:underline">{item.name}</Link>
    </li>)}</ul>
    <CreateHouseholdForm />
  </section>;
}
