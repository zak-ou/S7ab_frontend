# Formulaires et validation

Les pages restent des composants serveur. Chaque formulaire interactif utilise `useForm` pour enregistrer les champs, gérer le focus, les erreurs et la soumission. `zodResolver(schema)` traduit les erreurs Zod en erreurs de champs. `z.infer` déduit le type des valeurs depuis le schéma.

Les schémas d’accès sont dans `features/auth/schemas`, ceux de recherche dans `features/listings/schemas`. La lecture de l’URL réutilise les règles de recherche. Le formulaire conserve les paramètres annexes et le bouton de réinitialisation retire les filtres.

Pour ajouter un formulaire, définir son schéma et ses messages français, exporter son type, puis connecter les champs partagés avec `register` et afficher `errors.champ?.message`. Utiliser `handleSubmit` pour les données validées et désactiver le bouton pendant `isSubmitting`.

Les formulaires d’accès simulent une attente locale. L’adresse erreur@example.test déclenche une erreur générale de connexion. Toute autre adresse valide permet de tester la réussite avec un mot de passe non vide. Les données restent en mémoire et les champs sont vidés après réussite. Le lien de récupération ouvre une page informative.

Exécuter les tests de schémas et de simulation avec `npm test` (Node.js 22.13 ou supérieur).
