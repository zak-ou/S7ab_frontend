"use client";

import { useActionState, useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { addMember, createHousehold, recordExpense, recordSettlement } from "../actions";
import { categories, type MemberOption } from "../model";

const initial = { error: "" };
const panel = "space-y-3 rounded-panel border border-border bg-white p-4 sm:p-5";
function Feedback({ error, success }: { error: string; success?: string }) {
  return error ? <p role="alert" className="text-destructive">{error}</p> : success ? <p role="status">{success}</p> : null;
}

export function CreateHouseholdForm() {
  const [state, action, pending] = useActionState(createHousehold, initial);
  return <form action={action} className={panel}>
    <Input name="name" label="Nom du foyer" required maxLength={120} placeholder="Ex. Colocation Rabat" />
    <Feedback {...state} />
    <SubmitButton label="Créer le foyer" pending={pending} />
  </form>;
}

export function AddMemberForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(addMember.bind(null, id), initial);
  return <form action={action} className={panel}>
    <h2 className="text-lg font-semibold">Ajouter un colocataire</h2>
    <Input name="member" label="Lien du profil ou identifiant du membre" required />
    <Feedback {...state} />
    <SubmitButton label="Ajouter le membre" pending={pending} />
  </form>;
}

export function ExpenseForm({ id, members, today }: { id: string; members: MemberOption[]; today: string }) {
  const [state, action, pending] = useActionState(recordExpense.bind(null, id), initial);
  const [split, setSplit] = useState("EQUAL");
  return <form action={action} className={panel}>
    <h2 className="text-lg font-semibold">Nouvelle dépense</h2>
    <p className="text-sm">Enregistrez une dépense que vous avez payée.</p>
    <Input name="title" label="Libellé" required maxLength={160} />
    <Select name="category" label="Catégorie">{Object.entries(categories).map(([key, title]) => <option value={key} key={key}>{title}</option>)}</Select>
    <Input name="amount" label="Montant de la dépense (DH)" type="number" min="0.01" step="0.01" required />
    <Input name="expenseDate" label="Date de la dépense" type="date" max={today} defaultValue={today} required />
    <Select name="splitType" label="Répartition" value={split} onChange={e => setSplit(e.target.value)}>
      <option value="EQUAL">Parts égales</option><option value="CUSTOM">Montants personnalisés</option>
    </Select>
    <fieldset className="space-y-2">
      <legend className="font-semibold">{split === "EQUAL" ? "Membres concernés" : "Parts en DH · laissez vide pour exclure un membre"}</legend>
      {members.map(member => split === "EQUAL"
        ? <label className="flex min-h-10 items-center gap-2 break-all" key={member.id}>
            <input type="checkbox" defaultChecked name="members" value={member.id} />{member.label}
          </label>
        : <Input key={member.id} name={"share:" + member.id} label={member.label} type="number" min="0" step="0.01" />)}
    </fieldset>
    <Feedback {...state} />
    <SubmitButton label="Enregistrer la dépense" pending={pending} />
  </form>;
}

export function SettlementForm({ id, members, today }: { id: string; members: MemberOption[]; today: string }) {
  const [state, action, pending] = useActionState(recordSettlement.bind(null, id), initial);
  if (!members.length) return null;
  return <form action={action} className={panel}>
    <h2 className="text-lg font-semibold">Enregistrer un remboursement</h2>
    <p className="text-sm">Notez un paiement que vous avez déjà effectué.</p>
    <Select name="receiverId" label="Destinataire" defaultValue="" required>
      <option value="">Choisir un membre</option>
      {members.map(member => <option value={member.userId} key={member.id}>{member.label}</option>)}
    </Select>
    <Input name="amount" label="Montant remboursé (DH)" type="number" min="0.01" step="0.01" required />
    <Input name="settlementDate" label="Date du remboursement" type="date" max={today} defaultValue={today} required />
    <Input name="description" label="Description (facultatif)" maxLength={500} />
    <Feedback {...state} />
    <SubmitButton label="Enregistrer le remboursement" pending={pending} />
  </form>;
}
