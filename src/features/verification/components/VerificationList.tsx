import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { documentTypes, statusLabels, type VerificationPage } from "../model";
import { ReviewForm } from "./VerificationForms";

export function VerificationList({ result, page, admin = false }: { result: VerificationPage; page: number; admin?: boolean }) {
  return <section className="space-y-4">
    {!result.items.length && <p>Aucune demande sur cette page.</p>}
    {result.items.map(item => <Card key={item.id} className="space-y-3 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-semibold">{item.documentType === "LEGACY_UNCLASSIFIED" ? "Justificatif ancien" : documentTypes[item.documentType]}</h2>
        <Badge tone={item.status === "APPROVED" ? "accent" : "neutral"}>{statusLabels[item.status]}</Badge>
      </div>
      <p>Déposé le <time dateTime={item.submittedAt}>{item.submittedAt.slice(0, 10)}</time></p>
      {item.rejectionReason && <p className="break-words">Motif du refus · {item.rejectionReason}</p>}
      {admin && item.downloadable && <a className="text-primary underline" href={"/admin/verifications/" + item.id + "/document"}>Télécharger le justificatif</a>}
      {admin && item.status === "PENDING" && <ReviewForm id={item.id} />}
    </Card>)}
    <nav aria-label="Pages des demandes" className="flex gap-4">
      {page > 0 && <Link className="underline" href={"?page=" + (page - 1)}>Précédente</Link>}
      {page + 1 < result.totalPages && <Link className="underline" href={"?page=" + (page + 1)}>Suivante</Link>}
    </nav>
  </section>;
}
