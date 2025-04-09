import { Documentation } from '../types';

const templateDocumentation: Documentation = {
  id: 'id-unique', // Identifiant unique (utilisé dans l'URL)
  name: 'Nom du script',
  header: 'https://blog.chipnmodz.fr/wp-content/uploads/2013/09/GTAV3heros.jpg',
  developers: [
    {
      name: 'Soren',
      avatar: 'https://i.ibb.co/HTNJStym/t-l-chargement.jpg"',
    },
  ],
  description: 'Description courte du script',
  version: '1.0.0',
  lastUpdate: '2023-06-15', // Format YYYY-MM-DD
  githubUrl: 'https://github.com/lien-vers-repo', // Optionnel
  sections: [
    {
      title: 'Introduction',
      content: `
Ceci est l'introduction de votre documentation. 
Vous pouvez utiliser le format Markdown pour formater votre texte.

## Sous-titre en Markdown

- Liste à puces
- Autre élément
      `,
      subsections: [
        {
          title: 'Sous-section',
          content: 'Contenu de la sous-section',
        },
      ],
    },
    {
      title: 'zsz',
      content: `
Ceci est l'introduction de votre documentation. 
Vous pouvez utiliser le format Markdown pour formater votre texte.

## Sous-titre en Markdown

- Liste à puces
- Autre élément
      `,
      subsections: [
        {
          title: 'zzz',
          content: 'Contenu de la sous-section',
        },
      ],
    },
    {
      title: 'Installation',
      content: `
\`\`\`lua
-- Exemple de code
print("Installation")
\`\`\`
      `,
    },
    // Ajoutez d'autres sections selon vos besoins
  ],
};

// Ne pas exporter ce template directement, il sert uniquement de modèle
export default templateDocumentation;
