# Système de Documentation

Ce dossier contient toute la structure nécessaire pour ajouter facilement des documentations à votre site web.

## Comment ajouter une nouvelle documentation

1. **Créer un nouveau fichier de documentation**

   Copiez le fichier `docs/template.tsx` et renommez-le avec le nom de votre script (par exemple `docs/monScript.tsx`).

2. **Remplir les informations du template**

   Modifiez les informations dans le fichier copié :
   - `id`: un identifiant unique (utilisé pour la navigation)
   - `name`: le nom affiché de votre script
   - `description`: une description courte
   - `version`: la version actuelle
   - `lastUpdate`: date de la dernière mise à jour (YYYY-MM-DD)
   - `githubUrl`: lien vers le dépôt GitHub (optionnel)

3. **Structurer votre documentation**

   La documentation est organisée en sections et sous-sections :
   ```typescript
   sections: [
     {
       title: 'Titre de section',
       content: 'Contenu en Markdown ou JSX.Element',
       subsections: [
         {
           title: 'Titre de sous-section',
           content: 'Contenu de la sous-section'
         }
       ]
     }
   ]