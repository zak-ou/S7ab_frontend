import { Card } from "@/components/ui/Card";

const features = [
  { icon: "✓", title: "Des profils vérifiés", text: "Une fonctionnalité prévue pour renforcer la confiance entre membres." },
  { icon: "⌕", title: "Une recherche selon vos préférences", text: "Filtrez les annonces par ville, budget et disponibilité." },
  { icon: "↗", title: "Des échanges entre colocataires", text: "Une messagerie est prévue pour faciliter les premiers échanges." },
  { icon: "＋", title: "Les dépenses communes", text: "Un espace dédié aux dépenses partagées fait partie des fonctionnalités prévues." },
];

export function WhyS7habSection() {
  return <section aria-labelledby="why-title" className="space-y-6">
    <div className="max-w-2xl"><p className="text-sm font-semibold text-primary">Pensé pour la vie en commun</p>
      <h2 id="why-title" className="mt-1 text-3xl font-bold tracking-tight">Une colocation qui vous ressemble</h2></div>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{features.map((feature) =>
      <li key={feature.title}><Card className="h-full p-5">
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-primary/10 text-lg font-semibold text-primary">{feature.icon}</span>
        <h3 className="mt-4 font-semibold">{feature.title}</h3><p className="mt-2 text-sm leading-relaxed text-stone-700">{feature.text}</p>
      </Card></li>)}</ul>
  </section>;
}
