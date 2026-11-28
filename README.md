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

Pour préparer l’intégration future, copier `.env.example` vers `.env.local` et adapter `NEXT_PUBLIC_API_URL`. Indiquer l’URL de base de l’API, y compris le préfixe `/api/v1`. L’exemple utilise `http://localhost:8080/api/v1`.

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
