# Composants métier

Le catalogue local `/business-components` utilise les jeux de données de `lib/demo-business.ts` et `features/listings/demo-listings.ts`.

| Composant | Props et responsabilité |
| --- | --- |
| ListingCard | Les champs de Listing et query facultatif. Rend la photo ou son remplacement, le prix, les types, la disponibilité et le favori. |
| ListingGrid | listings, query facultatif et loading facultatif. Affiche les cartes, le squelette ou l’état vide. En présence de cartes, utiliser FavoritesProvider dans le layout. |
| UserCard | profile: UserProfile. Présente les informations publiques et la note si disponible. |
| ProfileCard | profile: UserProfile. Ajoute préférences et nombre d’avis publiés. |
| ReviewCard | review: Review. Seul le statut published produit du contenu. |
| ConversationCard | conversation: Conversation. Affiche le dernier échange, le compteur non lu et l’annonce associée si disponible. |

Les types sont définis dans chaque fonctionnalité. PublicIdentity contient seulement id, fullName et avatarUrl facultatif. Les composants sélectionnent explicitement les champs affichés. Les conversations du catalogue sont fictives ; une future messagerie doit vérifier les droits côté serveur.

```tsx
<FavoritesProvider><ListingGrid listings={annonces} /></FavoritesProvider>
<UserCard profile={profil} />
<ProfileCard profile={profil} />
<ReviewCard review={avis} />
<ConversationCard conversation={conversation} />
```
