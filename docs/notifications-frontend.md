# Centre de notifications

La cloche est intégrée à l’en-tête responsive de l’espace membre. Elle ouvre un aperçu des trois dernières notifications et donne accès à `/notifications`. Le compteur est partagé par les deux vues. Il est chargé à l’arrivée dans l’espace membre, actualisé au retour sur la fenêtre, à l’ouverture de la cloche et après les actions.

## Composants et appels API

- `NotificationBell` affiche le compteur et l’aperçu dans la modale du Design System.
- `NotificationList`, `NotificationFilters` et `NotificationItem` affichent les états de chargement, d’erreur, de lecture et les actions.
- `NotificationsProvider`, `useNotifications` et `useNotificationPage` partagent les pages demandées pendant 30 secondes, regroupent les requêtes identiques et invalident le cache après une mutation. Une mutation en cours désactive les autres actions.
- Le service client interroge les routes Next.js sous `/api/notifications`. Celles-ci délèguent à `memberApi` et utilisent la session HttpOnly existante. Le navigateur ne reçoit pas le jeton Spring Boot.

Le backend fournit des pages triées par date et un compteur, mais aucun filtre par état. Pour « Lues » et « Non lues », le serveur Next.js parcourt les pages Spring nécessaires et s’arrête dès qu’il a rempli la page demandée et trouvé une entrée de plus. Un filtre rare peut demander plusieurs appels sur une boîte volumineuse.

Les liens de notifications se limitent aux routes connues de messages, annonces, profils, dépenses et vérification. Une cible invalide affiche le titre sans action de navigation. Cliquer sur une notification non lue la marque comme lue avant d’ouvrir la ressource.

## Vérification

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Avec le backend démarré et la migration V13 appliquée, envoyer un message d’un compte à un autre. Dans le second compte, ouvrir l’aperçu, tester les filtres, ouvrir la notification, puis supprimer une entrée. Vérifier que le compteur suit les opérations et retombe à zéro après « Tout marquer comme lu ».

Le provider ouvre aussi une connexion STOMP pour la session membre. Un signal reçu ou une reconnexion déclenche une relecture REST du compteur et de la page affichée. Le filtrage natif côté Spring Boot reste à intégrer.
