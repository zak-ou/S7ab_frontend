# Recherche d’annonces

La page serveur `/listings` lit les paramètres avec `readSearch`, appelle `getListings` et transmet uniquement la page demandée à `ListingGrid`. Les cartes et leur lien de retour conservent la requête. Le catalogue fictif se trouve dans `features/listings/demo-listings.ts`.

| Paramètre | Comportement |
| --- | --- |
| city, neighborhood | Correspondance partielle, insensible aux accents et à la casse. |
| minBudget, maxBudget | Montants mensuels en DH, bornes incluses. |
| type | OFFER ou LOOKING_FOR_ROOMMATE. L’ancien paramètre listingType reste accepté. |
| availableFrom | Date d’entrée souhaitée au format AAAA-MM-JJ. Le logement doit être disponible à cette date. |
| genderPreference | ANY pour les annonces sans préférence, WOMEN ou MEN. Un champ vide accepte toutes les préférences. |
| petsAllowed | true ou false. Une valeur absente accepte aussi les annonces sans information. |
| sort | createdAt,desc par défaut, monthlyBudget,asc, monthlyBudget,desc ou availableFrom,asc. Les égalités sont départagées par identifiant. |
| page, size | Index à partir de 0. Tailles proposées : 2, 6, 12 (défaut), 24. |

Exemple : `/listings?city=Casablanca&maxBudget=3000&type=OFFER&page=0&size=12&sort=monthlyBudget,asc`.

Le panneau client lit l’URL avec `useSearchParams`. Le formulaire React Hook Form valide le brouillon avec le schéma Zod étendu des annonces. La soumission, le tri et la taille utilisent `useRouter` et `usePathname` pour modifier la recherche et revenir à la première page. La réinitialisation conserve le tri, la taille et les paramètres étrangers. Les pages sont des liens Next.js et l’historique du navigateur restaure les critères appliqués.

Une erreur de filtre dans une URL directe affiche un message et permet de corriger les critères. Les paramètres de pagination ou de tri non reconnus reprennent leurs valeurs par défaut. Un index au-delà des résultats redirige vers la dernière page accessible. Le segment fournit un squelette de chargement et une frontière d’erreur avec nouvelle tentative.

Avec une URL d’API configurée, le serveur consulte les annonces actives de Spring Boot. Les critères compatibles (type, budget et date) sont envoyés à l’API. L’adaptateur parcourt les pages correspondantes, ajoute les trois exemples étiquetés et applique les autres filtres avant le tri et la pagination finale. Cette stratégie conserve la recherche partielle et les filtres animaux et genre du catalogue initial. Pour un catalogue volumineux, déplacer ces filtres dans Spring et séparer les exemples du catalogue public.
