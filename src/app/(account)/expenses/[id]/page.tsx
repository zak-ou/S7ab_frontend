import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { formatDirhams } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { AddMemberForm, ExpenseForm, SettlementForm } from "@/features/expenses/components/LedgerForms";
import { ledger, ledgerAll, ledgerMembers } from "@/features/expenses/server";
import { categories, type Balance, type Expense, type ExpenseDetails, type Household, type Member, type PageData, type Settlement } from "@/features/expenses/model";

const uuid = z.uuid();
function index(value: unknown) {
  return typeof value === "string" && /^\d{1,6}$/.test(value) ? Number(value) : 0;
}

function Pager({ page, total, href }: { page: number; total: number; href: (value: number) => string }) {
  return <div className="flex gap-4">
    {page > 0 && <Link className="underline" href={href(page - 1)}>Précédents</Link>}
    {page + 1 < total && <Link className="underline" href={href(page + 1)}>Suivants</Link>}
  </div>;
}

export default async function Page({ params, searchParams }: PageProps<"/expenses/[id]">) {
  const { id } = await params;
  if (!uuid.safeParse(id).success) notFound();
  const households = await ledgerAll<Household>("/households");
  const household = households.find(item => item.id === id);
  if (!household) notFound();
  const query = await searchParams;
  const expensePage = index(query.expenses);
  const settlementPage = index(query.settlements);
  const detailId = uuid.safeParse(query.detail).data;
  const base = "/households/" + id;
  const [members, { balances }, expenses, settlements, detail] = await Promise.all([
    ledgerAll<Member>(base + "/members"), ledger<{ balances: Balance[] }>(base + "/balances"),
    ledger<PageData<Expense>>(base + "/expenses?page=" + expensePage),
    ledger<PageData<Settlement>>(base + "/settlements?page=" + settlementPage),
    detailId ? ledger<ExpenseDetails & { householdId: string }>("/expenses/" + detailId) : undefined,
  ]);
  if (detail && detail.householdId !== id) notFound();
  if ((expensePage && expensePage >= expenses.totalPages) || (settlementPage && settlementPage >= settlements.totalPages)) redirect("/expenses/" + id);
  const { me, roster } = await ledgerMembers(members);
  const active = roster.filter(member => member.status === "ACTIVE");
  const label = (userId: string) => roster.find(member => member.userId === userId)?.label ?? userId;
  const today = new Date().toISOString().slice(0, 10);
  const paging = (e: number, s: number) => "?expenses=" + e + "&settlements=" + s;
  return <section className="space-y-6">
    <Link href="/expenses" className="text-primary underline">Mes foyers</Link>
    <h1 className="break-words text-3xl font-bold">{household.name}</h1>
    <Card className="space-y-3 p-5">
      <h2 className="text-xl font-semibold">Soldes nets</h2>
      <ul className="space-y-1">{balances.map(item => <li key={item.userId} className="break-all">
        {label(item.userId)} · {item.netBalance === 0 ? "À jour" :
          (item.netBalance > 0 ? "À recevoir " : "À rembourser ") + formatDirhams(Math.abs(item.netBalance))}
      </li>)}</ul>
    </Card>
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <ExpenseForm id={id} members={active} today={today} />
      <div className="space-y-4">
        <SettlementForm id={id} members={active.filter(member => member.userId !== me)} today={today} />
        {household.myRole === "ADMIN" && <AddMemberForm id={id} />}
        <Card className="space-y-3 p-5">
          <h2 className="text-lg font-semibold">Membres du foyer</h2>
          <ul className="space-y-2">{roster.map(member => <li className="break-all" key={member.id}>
            {member.label}{member.status === "LEFT" && " · Ancien membre"}
          </li>)}</ul>
        </Card>
      </div>
    </div>
    <Card className="space-y-3 p-5">
      <h2 className="text-xl font-semibold">Historique des dépenses</h2>
      {!expenses.items.length && <p>Aucune dépense enregistrée.</p>}
      <ul className="space-y-3">{expenses.items.map(expense => <li className="break-words" key={expense.id}>
        <Link className="font-semibold text-primary underline" href={paging(expensePage, settlementPage) + "&detail=" + expense.id + "#repartition"}>{expense.title}</Link>
        <p>{expense.expenseDate} · {categories[expense.category]} · {formatDirhams(expense.amount)} · Payé par {label(expense.paidBy)}</p>
      </li>)}</ul>
      <Pager page={expensePage} total={expenses.totalPages} href={n => paging(n, settlementPage)} />
    </Card>
    {detail && <Card className="space-y-3 p-5">
      <h2 id="repartition" className="break-words text-xl font-semibold">Répartition · {detail.title}</h2>
      <p>Payé par {label(detail.paidBy)}</p>
      <ul className="space-y-2">{detail.shares.map(share => <li key={share.id} className="break-all">
        {label(share.userId)} · Part {formatDirhams(share.shareAmount)} · Reste dû {formatDirhams((Math.round(share.shareAmount * 100) - Math.round(share.settledAmount * 100)) / 100)}
      </li>)}</ul>
    </Card>}
    <Card className="space-y-3 p-5">
      <h2 className="text-xl font-semibold">Historique des remboursements</h2>
      {!settlements.items.length && <p>Aucun remboursement enregistré.</p>}
      <ul className="space-y-3">{settlements.items.map(item => <li className="break-all" key={item.id}>
        <p>{label(item.payerId)} → {label(item.receiverId)} · {formatDirhams(item.amount)} · {item.settlementDate}</p>
        {item.description && <p>{item.description}</p>}
      </li>)}</ul>
      <Pager page={settlementPage} total={settlements.totalPages} href={n => paging(expensePage, n)} />
    </Card>
  </section>;
}
