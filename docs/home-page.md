# Page d’accueil

La route publique `/` définit les métadonnées SEO et rend `HomePageContent`. Les six sections se trouvent dans `src/features/home/components`. Le hero, les avantages, les étapes, les annonces et l’appel à l’action sont rendus côté serveur.

Le formulaire client utilise React Hook Form, zodResolver et le schéma partagé searchSchema. Il navigue vers /listings avec les seuls champs remplis. La recherche sans critère affiche toutes les annonces. Les favoris utilisent le provider existant.

home-data.ts sélectionne trois exemples dans les données de démonstration des annonces. ListingGrid réutilise les cartes et badges du domaine. Une future source serveur pourra remplacer cette sélection.

Le bouton de publication ouvre /my-listings/new, qui invite le visiteur à se connecter puis ouvre le formulaire avec aperçu. Les trois cartes de la vitrine restent des exemples fictifs.

Le visuel du hero est une photographie illustrative de salon, servie localement en WebP avec next/image. Source : https://images.unsplash.com/photo-1600210492486-724fe5c67fb0 .
