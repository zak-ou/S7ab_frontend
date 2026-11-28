# Architecture frontend S7hab.ma

Le frontend Next.js est un dépôt indépendant du backend Spring Boot. Il utilise l’App Router, TypeScript strict et Tailwind CSS.

| Dossier sous src/ | Responsabilité |
| --- | --- |
| `app/(public)/` | Accueil, annonces, connexion et inscription sous le layout public |
| `app/(account)/account/` | Layout des futures pages utilisateur sous `/account` |
| `app/(admin)/admin/` | Layout des futures pages d’administration sous `/admin` |
| `components/ui/` | Contrôles, surfaces et états génériques |
| `components/layout/` | Navbar, pied de page et structure de page |
| `features/listings/` | Modèle, démonstration, recherche et affichage des annonces |
| `features/favorites/` | Interaction de mise en favori |
| `lib/`, `types/`, `constants/` | Configuration, formats, types et constantes partagés |
| `hooks/`, `services/` | Emplacements pour les futurs hooks partagés et adaptateurs |

Les groupes entre parenthèses conservent les URL publiques. Les layouts utilisateur et admin prendront effet à l’ajout de leurs pages. Les contrôles d’accès seront intégrés avec l’authentification.

## Composants et conventions

- `Button` accepte les props HTML natives et les variantes `primary`, `secondary`, `outline` et `destructive`.
- `Input`, `Textarea` et `Select` partagent le libellé et le message associé au contrôle. La prop `error` active `aria-invalid`. `Checkbox` est une case native avec libellé.
- `Badge` affiche un libellé court et `Card` fournit la surface commune.
- `Modal` utilise un élément `dialog` natif piloté par les props `open` et `onClose`. La fermeture est disponible via Échap ou le bouton Fermer.
- `LoadingIndicator`, `EmptyState` et `ErrorState` présentent les états courants.
- Les cartes composent des composants dédiés à l’image, au prix, au statut et au favori. Pour une image distante, autoriser précisément son domaine et son chemin dans `images.remotePatterns` de Next.js.

Les teintes pierre structurent les surfaces, l’émeraude identifie les actions, le rouge signale les erreurs et l’ambre les statuts intermédiaires. Réutiliser les surfaces, contrôles natifs et indicateurs de focus existants.

## Frontière serveur et navigateur

Les routes, layouts, cartes et listes restent côté serveur. Le serveur applique les filtres d’annonces lus dans l’URL après soumission du formulaire. Les composants serveur passent des props sérialisables aux composants clients imbriqués.

`PublicNavbar` lit l’URL et gère le menu mobile. `FavoriteButton` partage un état temporaire par identifiant dans le layout annonces. `Modal` utilise l’API du navigateur. La frontière `error.tsx` fournit une action de réessai côté client.

## Configuration et formats

`lib/api-config.ts` lit `NEXT_PUBLIC_API_URL`. `types/api.ts` définit le modèle de résultat des futurs adaptateurs. Le format des réponses HTTP sera défini à partir du contrat REST. `lib/format.ts` formate les montants en MAD et les dates dans le fuseau Africa/Casablanca.

## Ajouter une fonctionnalité

1. Placer le modèle et les composants métier dans `features/<fonctionnalité>/`.
2. Ajouter les routes au groupe approprié dans `app/`.
3. Réutiliser les contrôles et états de `components/ui/`. Placer les interactions dans le plus petit composant client possible.
4. Vérifier le parcours, les états vides et d’erreur, puis lancer `npm run lint`, `npm run typecheck` et `npm run build`.

Voir [les frontières serveur et client](server-client-components.md) pour le détail du filtrage et des favoris.
