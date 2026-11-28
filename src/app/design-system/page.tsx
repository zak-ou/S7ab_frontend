import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { DialogExample } from "./DialogExample";

export const metadata = { title: "Design System · S7hab.ma", robots: { index: false } };

const palette = [
  ["Primary", "bg-primary"], ["Accent", "bg-accent"], ["Background", "bg-background"],
  ["Foreground", "bg-foreground"], ["White", "bg-white"], ["Muted", "bg-muted"],
  ["Border", "bg-border"], ["Destructive", "bg-destructive"], ["Success", "bg-success"],
];
function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-4 border-t border-border pt-6">
    <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>{children}
  </section>;
}

export default function DesignSystemPage() {
  return <main className="mx-auto max-w-shell space-y-10 px-6 py-12">
    <header><p className="font-bold text-primary">S7hab.ma</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">Design System</h1></header>
    <Section title="Palette"><ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
      {palette.map(([label, color]) => <li key={label}><div className={`mb-2 h-16 rounded-control border border-border ${color}`} /><span className="text-sm">{label}</span></li>)}
    </ul></Section>
    <Section title="Typographie"><p className="text-3xl font-bold">La colocation au Maroc</p>
      <p>Texte courant · Segoe UI ou police système.</p><small>Informations complémentaires</small></Section>
    <Section title="Boutons"><div className="flex flex-wrap items-center gap-3">
      <Button>Principal</Button><Button variant="secondary" size="sm">Secondaire</Button>
      <Button variant="outline" size="lg">Contour</Button><Button variant="ghost" icon="＋">Ajouter</Button>
      <Button variant="danger">Supprimer</Button><Button disabled>Indisponible</Button><Button loading>Envoi en cours</Button>
    </div></Section>
    <Section title="Champs"><div className="grid gap-4 sm:grid-cols-3">
      <Input label="Ville" placeholder="Casablanca" message="Ville du logement" />
      <Input label="Budget" error="Indiquez un montant positif." /><Input label="Référence" disabled value="S7-123" />
    </div></Section>
    <Section title="Badges"><div className="flex flex-wrap gap-2">{(["success","warning","danger","neutral","info"] as const).map(
      (variant, i) => <Badge key={variant} variant={variant}>{["Disponible","En attente","Refusée","Brouillon","Information"][i]}</Badge>)}</div></Section>
    <Section title="Cartes et avatars"><Card className="flex flex-wrap items-center gap-4 p-6">
      <Avatar name="Amal Mansouri" size="lg" /><div><h3 className="font-semibold">Amal Mansouri</h3><p>Profil de démonstration</p></div>
      <Avatar name="Yassine Bennani" /><Avatar name="Sara" size="sm" /></Card></Section>
    <Section title="Dialogue"><DialogExample /></Section>
    <Section title="États"><LoadingIndicator /><EmptyState title="Aucune annonce" description="Essayez une autre ville." /></Section>
  </main>;
}
