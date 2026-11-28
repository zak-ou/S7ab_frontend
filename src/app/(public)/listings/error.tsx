"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";

export default function ListingsError({ reset }: { reset: () => void }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <ErrorState
      title="Impossible d’afficher les annonces."
      description="Réessayez dans un instant."
      action={
        <Button variant="outline" disabled={pending} onClick={retry}>
          {pending ? "Nouvel essai…" : "Réessayer"}
        </Button>
      }
    />
  );
}
