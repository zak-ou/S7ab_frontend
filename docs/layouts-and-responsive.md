# Layouts et responsive

Le root layout définit la langue et le document HTML. Les groupes App Router organisent les layouts sans modifier les URL. Les catalogues de composants restent indépendants.

- `(public)` utilise PublicLayout, la Navbar, un lien d’évitement et le Footer. « Comment ça marche » mène à la page existante `/about`.
- `(account)` enveloppe /dashboard, /profile, /my-listings, /messages, /expenses et /settings, ainsi que les conversations. Ce groupe est un aperçu de l’espace membre ouvert sans authentification.
- Navbar partage les définitions de liens et le calcul de la section active. La page exacte reçoit aria-current="page" et une section parente aria-current="location". Le bouton mobile expose aria-expanded et aria-controls. Échap ferme le menu et rend le focus au bouton.
- DashboardHeader ouvre deux dialogues natifs du Design System pour les notifications de démonstration et les liens du compte. Les layouts et le footer restent rendus côté serveur.
- Sous 1024 px, la navigation principale se déplie dans le flux. Dès 1024 px, le public affiche une barre horizontale et le dashboard une colonne latérale de 16 rem. La sidebar reste accessible pendant le défilement et peut défiler indépendamment sur les écrans courts. Les grilles d’annonces utilisent une colonne, deux dès 640 px, trois dès 1024 px. Le contenu central conserve un défilement de document naturel.
- Les pages Conditions et Confidentialité décrivent le statut de la démonstration. Les textes définitifs restent à rédiger avant ouverture.
