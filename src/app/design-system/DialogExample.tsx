"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

export function DialogExample() {
  const [open, setOpen] = useState(false);
  return <>
    <Button variant="outline" aria-haspopup="dialog" onClick={() => setOpen(true)}>Ouvrir le dialogue</Button>
    <Modal open={open} title="Aperçu du dialogue" onClose={() => setOpen(false)}>
      <p>Utilisez Échap ou le bouton Fermer pour revenir au catalogue.</p>
    </Modal>
  </>;
}
