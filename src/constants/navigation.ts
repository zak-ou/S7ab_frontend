export const publicNavigation = [
  { href: "/", label: "Accueil" },
  { href: "/listings", label: "Explorer les annonces" },
  { href: "/about", label: "Comment ça marche" },
] as const;

export const guestNavigation = [
  { href: "/login", label: "Connexion" },
  { href: "/register", label: "Inscription" },
] as const;

export const accountNavigation = [
  { href: "/dashboard", label: "Tableau de bord" },
  { href: "/profile", label: "Mon profil" },
  { href: "/my-listings", label: "Mes annonces" },
  { href: "/favorites", label: "Mes favoris" },
  { href: "/messages", label: "Mes messages" },
  { href: "/expenses", label: "Mes dépenses" },
  { href: "/settings", label: "Paramètres" },
] as const;

export function activeRoute(pathname: string, href: string): "page" | "location" | undefined {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(href + "/")) return "location";
  return undefined;
}
