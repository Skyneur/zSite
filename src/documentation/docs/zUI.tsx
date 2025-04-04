import React from 'react';
import { Documentation } from '../types';

const zUIDocumentation: Documentation = {
  id: 'zui',
  name: 'zUI',
  description: 'zUI est une bibliothèque avancée pour créer des menus NUI dans FiveM, alliant sobriété, optimisation et esthétique.',
  version: '2.0.0',
  lastUpdate: '2023-06-15',
  githubUrl: 'https://github.com/ZProject-Official/zUI',
  sections: [
    {
      title: 'Présentation',
      content: 'zUI est une bibliothèque permettant de créer facilement des interfaces utilisateur pour FiveM. Elle offre des menus, des notifications et des modals personnalisables avec un design moderne.',
    },
    {
      title: 'Installation',
      content: `
Pour installer zUI dans votre serveur FiveM, suivez ces étapes:

1. Téléchargez la dernière version depuis GitHub
2. Extrayez le contenu dans votre dossier resources
3. Ajoutez la ligne suivante à votre server.cfg:

\`\`\`lua
ensure zUI
\`\`\`

4. Redémarrez votre serveur
      `
    },
    {
      title: 'Thèmes',
      content: 'zUI offre un système de thèmes complet permettant de personnaliser tous les éléments de l\'interface.',
      subsections: [
        {
          title: 'Introduction',
          content: 'Le système de thèmes permet de personnaliser les couleurs, les animations et les éléments visuels de zUI.'
        },
        {
          title: 'Thème du menu',
          content: 'Vous pouvez personnaliser l\'apparence des menus en modifiant le fichier de thème.'
        },
        {
          title: 'Thème du Context menu',
          content: 'Les menus contextuels peuvent être stylisés séparément des menus principaux.'
        },
        {
          title: 'Thème des notifications',
          content: `Les **notifications** de **zUI** permettent de personnaliser les messages affichés à l'utilisateur en fonction de l'événement ou du contexte. Elles peuvent être configurées pour s'afficher avec différentes couleurs, animations et polices, offrant ainsi une expérience utilisateur plus interactive et esthétique.

Le fichier *theme.json* permet de configurer les aspects suivants des notifications : couleurs, animations, polices, et autres options spécifiques pour différents types de notifications.

### Exemple de code

\`\`\`lua
local Menu = zUI.CreateMenu(Title, Subtitle, Description, Banner, Key, Description)
local Menu = zUI.CreateMenu(Title, Subtitle, Description, Banner, Key, Description)
local Menu = zUI.CreateMenu(Title, Subtitle, Description, Banner, Key, Description)
\`\`\`
          `
        },
        {
          title: 'Thème du modal',
          content: 'Les fenêtres modales peuvent être personnalisées avec des couleurs et animations spécifiques.'
        }
      ]
    },
    {
      title: 'Fonctions',
      content: 'zUI propose de nombreuses fonctions pour manipuler les éléments d\'interface.'
    }
  ]
};

export default zUIDocumentation;