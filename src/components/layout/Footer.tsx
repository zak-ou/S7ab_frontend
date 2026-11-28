import Link from "next/link";
import { publicNavigation } from "@/constants/navigation";

const sections = [
  { title: "Navigation", links: publicNavigation.slice(0, 3) },
  { title: "Aide et informations", links: [
    { href: "/forgot-password", label: "Mot de passe oublié" },
    { href: "/conditions", label: "Conditions d’utilisation" },
    { href: "/confidentialite", label: "Politique de confidentialité" },
  ] },
];

export function Footer() {
  return <footer className="border-t border-border bg-white">
    <div className="mx-auto grid max-w-shell gap-6 px-4 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
      <div><p className="text-lg font-bold text-primary">S7hab.ma</p>
        <p className="mt-2 max-w-sm text-sm text-stone-700">La colocation au Maroc pour les étudiants, stagiaires et jeunes actifs.</p></div>
      {sections.map(({ title, links }) => <nav aria-label={`Pied de page · ${title}`} key={title}>
        <h2 className="mb-1 font-semibold">{title}</h2>
        <ul>{links.map(({ href, label }) => <li key={href}>
          <Link href={href} className="inline-flex min-h-11 items-center text-sm text-primary hover:underline">{label}</Link>
        </li>)}</ul>
      </nav>)}
    </div>
  </footer>;
}
