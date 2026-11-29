"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { Button } from "@/components/ui/Button";
import { reviewDocument, submitDocument } from "../actions";
import { documentTypes } from "../model";

export function UploadForm() {
  const [state, action, pending] = useActionState(submitDocument, { error: "" });
  return <form action={action} className="space-y-4">
    <Select name="documentType" label="Type de justificatif">
      {Object.entries(documentTypes).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </Select>
    <Input required name="file" type="file" label="Justificatif" accept=".jpg,.jpeg,.png" message="JPEG ou PNG · 5 Mio maximum" />
    {state.error && <p role="alert">{state.error}</p>}
    {state.success && <p role="status">Demande envoyée.</p>}
    <SubmitButton label="Envoyer le justificatif" pending={pending} />
  </form>;
}

export function ReviewForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(reviewDocument.bind(null, id), { error: "" });
  return <form action={action} className="space-y-3">
    <Input name="reason" label="Motif en cas de refus" maxLength={500} />
    {state.error && <p role="alert">{state.error}</p>}
    <div className="flex flex-wrap gap-3">
      <Button type="submit" name="decision" value="approve" disabled={pending}>Approuver</Button>
      <Button type="submit" name="decision" value="reject" variant="danger" disabled={pending}>Refuser</Button>
    </div>
  </form>;
}
