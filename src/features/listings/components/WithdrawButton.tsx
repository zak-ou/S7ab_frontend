"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { withdrawListing } from "../actions";

export function WithdrawButton({ id, title, size }: { id: string; title: string; size?: "sm" }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return <>
    <Button variant="outline" size={size} aria-haspopup="dialog" onClick={() => setOpen(true)}>Retirer</Button>
    <Modal open={open} onClose={() => setOpen(false)} title="Retirer cette annonce ?">
      <p className="mb-4">« {title} » disparaîtra de la recherche. Vous pourrez la republier depuis cet espace.</p>
      {error && <p role="alert">{error}</p>}
      <Button variant="danger" loading={pending} onClick={() => start(async () => {
        try {
          const result = await withdrawListing(id);
          setError(result.error);
          if (!result.error) setOpen(false);
        } catch { setError("Le retrait a échoué. Réessayez."); }
      })}>Confirmer le retrait</Button>
    </Modal>
  </>;
}
