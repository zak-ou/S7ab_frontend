# Design System S7hab.ma

Le catalogue est accessible à `/design-system`. Cette route de référence est hors navigation publique et demande aux moteurs de recherche de ne pas l’indexer. Elle reste accessible par URL.

## Tokens Tailwind 4

Modifier `src/styles/tokens.css`, importé après Tailwind dans `app/globals.css`. Les couleurs de rôle génèrent les classes `bg-primary`, `text-foreground`, etc. L’accent ambre s’utilise avec un texte sombre. La base d’espacement est de 4 px. Les rayons control et panel distinguent champs et surfaces. Utiliser `shadow-panel` et `max-w-shell` pour les cartes et conteneurs. Les seuils responsive sont ceux de Tailwind. La police Segoe UI se replie sur la police système et ne nécessite aucun téléchargement.

## Composants

- Button accepte primary, secondary, outline, ghost et danger, les tailles sm/md/lg, icon, disabled et loading. Le chargement désactive le bouton et expose aria-busy. Conserver un libellé accessible. La variante destructive reste compatible.
- Input, Select et Textarea utilisent Field pour associer label, message descriptif et error au contrôle. Checkbox fournit un contrôle natif.
- Badge accepte success, warning, danger, neutral et info. Les anciennes valeurs de tone restent utilisables.
- Card fournit une surface. Avatar reçoit name, src facultatif et size. Il affiche les initiales en cas d’image absente ou en erreur.
- Modal reçoit open, onClose, title et children. Le dialogue natif gère le focus et la touche Échap. LoadingIndicator, EmptyState et ErrorState représentent les états de page.

```tsx
<Button variant="outline" loading={pending}>Enregistrer</Button>
<Input label="Ville" message="Ville du logement" placeholder="Rabat" />
<Badge variant="success">Disponible</Badge>
<Avatar name="Amal Mansouri" size="sm" />
```

Pour ajouter une variante, compléter la table typée du composant avec des classes Tailwind littérales basées sur les tokens. Ajouter son exemple dans le catalogue puis vérifier son contraste, son comportement clavier et les tests.
