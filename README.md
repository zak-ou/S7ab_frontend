# S7hab.ma

Frontend indépendant de S7hab.ma, une plateforme marocaine de colocation. La page d’accueil est statique et fonctionne sans le backend Spring Boot.

## Installation et lancement

Node.js 20.9 ou supérieur et npm sont requis.

```sh
npm ci
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Configuration de l’API

Pour activer l’inscription, la connexion et la publication, copier `.env.example` vers `.env.local` et adapter `NEXT_PUBLIC_API_URL`. Indiquer l’URL de base de l’API, y compris le préfixe `/api/v1`. L’exemple utilise `http://localhost:8080/api/v1`.

Le serveur Next.js appelle Spring Boot. Après une inscription et une connexion, la rubrique Mes annonces permet de publier, modifier et retirer une annonce. Les jetons d’accès et de renouvellement sont conservés dans des cookies HttpOnly. À l’expiration du jeton d’accès, une page privée demande son renouvellement. Si la session a expiré, la connexion reprend la page demandée. La déconnexion révoque le jeton de renouvellement côté Spring Boot et efface les cookies. En production, servir le site en HTTPS.

La variable est facultative pour la page d’accueil. Sa lecture est centralisée dans `src/lib/api-config.ts`. Next.js peut intégrer les variables `NEXT_PUBLIC_` au code envoyé au navigateur lors du build. Utiliser uniquement une URL sans secret.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Démarrer le serveur de développement |
| `npm run lint` | Vérifier le code avec ESLint |
| `npm run typecheck` | Générer les types Next.js et vérifier TypeScript |
| `npm run build` | Compiler pour la production |
| `npm run start` | Servir la version de production après le build |

## Structure de `src/`

- `app/` contient les routes, le layout et les styles globaux.
- `components/` accueille les composants partagés.
- `features/` regroupe le code par fonctionnalité métier.
- `hooks/` accueille les hooks React partagés.
- `lib/` contient la configuration et les utilitaires.
- `services/` accueille les intégrations futures, dont l’accès à l’API.
- `types/` et `constants/` accueillent les types et constantes partagés.

L’alias `@/*` pointe vers `src/*`.

Voir [le guide d’architecture frontend](docs/frontend-architecture.md) pour les layouts, les composants et l’ajout de fonctionnalités.

## Docker local

Depuis le dossier voisin `s7ab_backend`, lancer `docker compose up -d --build frontend`. Compose démarre également Spring Boot et PostgreSQL. Ouvrir [http://127.0.0.1:3001](http://127.0.0.1:3001). Le port 3001 permet de garder le serveur de développement sur le port 3000. Pour le changer, définir `FRONTEND_PORT` dans le fichier `.env` du backend.

Le conteneur Next.js appelle Spring Boot via `API_SERVER_URL=http://backend:8080/api/v1`. Ce Compose est prévu pour un accès HTTP local. Pour un déploiement HTTPS, garder les cookies sécurisés en omettant `S7HAB_LOCAL_HTTP`.

## Jenkins

Créer un job Pipeline distinct pour le dépôt frontend. Choisir **Pipeline script from SCM**, configurer le dépôt Git du frontend et la branche à construire, puis utiliser le chemin `Jenkinsfile`.

Sur Jenkins, configurer une installation Node.js 22 nommée `node-22` dans **Manage Jenkins > Tools** avec le plugin NodeJS. Le job utilise aussi les plugins Pipeline, Git et JUnit et un agent Linux avec `sh` et `tar`, comme le pipeline backend pour les commandes shell.

Le pipeline installe les dépendances via le fichier de verrouillage, exécute ESLint, TypeScript et les tests Node, puis publie les résultats JUnit. Il archive `s7hab-frontend.tar.gz` après un build réussi. L'archive contient le serveur Next.js autonome et ses ressources. Après extraction sur un hôte Linux compatible avec l'agent de build, lancer `node server.js` avec la configuration d'environnement du déploiement, notamment `API_SERVER_URL`.
