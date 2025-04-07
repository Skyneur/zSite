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
      content: `**[zUI](https://github.com/ZProject-Official/zUI)** est une bibliothèque avancée dédiée à la création de menus NUI pour **FiveM**, qui allie sobriété, optimisation et esthétique. Ce projet vise à moderniser la création de menus tout en facilitant le travail des développeurs grâce à une interface intuitive et performante.

## Technologies Utilisées

- **React** pour l'interface utilisateur, offrant une structure moderne et dynamique.
- **Lua** pour les scripts, permettant une gestion fluide de l'intégration dans FiveM.

Cette combinaison de technologies permet à zUI d'apporter une expérience utilisateur optimisée tout en offrant une flexibilité maximale pour les développeurs.

## Points Forts de zUI

- **Optimisation** : zUI est conçu pour fonctionner de manière fluide, même sur des serveurs avec des performances limitées. Chaque élément est optimisé pour réduire au minimum l'impact sur le serveur.
- **Sobriété et Esthétique** : Inspiré de **RageUI**, zUI apporte une esthétique épurée et moderne à vos interfaces de menus, sans sacrifier la simplicité d'utilisation.
- **Facilité de Création** : zUI simplifie le processus de création de menus interactifs, permettant aux développeurs de se concentrer sur l'essentiel.

## Inspirations et Améliorations

Bien que **zUI** s'inspire largement de **RageUI**, il se distingue par plusieurs améliorations notables :

- Une **meilleure gestion des performances** pour des menus plus réactifs et plus fluides.
- Une **interface utilisateur modernisée**, exploitant les possibilités de **React** pour offrir une expérience plus riche et interactive.

## Pourquoi Choisir zUI ?

Si vous cherchez une solution fiable et élégante pour créer des menus NUI sur FiveM, zUI est fait pour vous. Que vous soyez un développeur expérimenté ou débutant, cette bibliothèque vous fournira les outils nécessaires pour concevoir des menus à la fois esthétiques et performants.

## Contribution et Support

Nous encourageons la communauté à contribuer à l'amélioration de zUI. Si vous rencontrez des problèmes ou avez des suggestions d'améliorations, n'hésitez pas à ouvrir un ticket sur notre [serveur Discord Support](https://discord.gg/lien). Vous pouvez également consulter la documentation pour en savoir plus sur l'utilisation de zUI.

---

zUI, développé par **zSquad**, est un outil en constante évolution, pensé pour répondre aux besoins des développeurs de la communauté FiveM.

[Exemples de zUI](https://raw.githubusercontent.com/ZProject-Official/zUI/main/examples.png)`,
    },
    {
      title: 'Installation',
      content: `**zUI** est une bibliothèque avancée qui s'intègre directement dans une resource existante sur votre serveur FiveM. Suivez les étapes ci-dessous pour l'installer correctement et vous assurer qu'elle fonctionne de manière optimale.

## 1. Télécharger zUI

Vous avez deux options pour télécharger **zUI** :

- **Via GitHub Releases** : Allez sur la page des [Releases GitHub](https://github.com/ZProject-Official/zUI/releases) et téléchargez la dernière version stable.
- **Via le Répertoire GitHub** : Téléchargez directement le code source sous forme de \`.zip\` ou clonez le répertoire avec :

\`\`\`bash
git clone https://github.com/ZProject-Official/zUI.git
\`\`\`

## **Si vous avez téléchargé le \`.zip\` du dépôt**

> Si vous avez téléchargé le \`.zip\` du dépôt, vous devrez installer [Node.js](https://nodejs.org) pour pouvoir compiler la partie **React** de la bibliothèque.

### 2. Ajouter zUI à votre Resource

Une fois **zUI** téléchargé, déplacez-le dans le dossier de votre resource sur votre serveur **FiveM**. Assurez-vous que la structure des fichiers est correctement organisée.

Ensuite, vous devrez adapter le fichier \`fxmanifest.lua\` de votre resource pour inclure **zUI**. Voici un exemple :

\`\`\`lua
fx_version "cerulean"
game "gta5"
lua54 "yes"

author "zSquad - Soren & Jules"
description "zUI is an advanced library for creating NUI menus in FiveM, combining simplicity, optimization, and aesthetics. Built with React for the interface and Lua for scripting, it modernizes and simplifies menu creation, drawing inspiration from RageUI while enhancing the user experience."
version "1.0.6"
repository "https://github.com/ZProject-Official/zUI"

files {
    "zUI/menus/theme.json",
    "zUI/notifications/theme.json",
    "zUI/contextMenus/theme.json",
    "zUI/modals/theme.json",
    "zUI/user-interface/build/index.html",
    "zUI/user-interface/build/**/*"
}

ui_page "zUI/user-interface/build/index.html"

client_scripts {
    -- [[zUI]]
    "zUI/*.lua",
    "zUI/items/*.lua",
    "zUI/menus/_init.lua",
    "zUI/menus/menu.lua",
    "zUI/menus/methods/*.lua",
    "zUI/menus/functions/*.lua",
    "zUI/notifications/*.lua",
    "zUI/contextMenus/components/*.lua",
    "zUI/contextMenus/*.lua",
    "zUI/contextMenus/functions/*.lua",
    "zUI/modals/*.lua",
    -- [[Script]]
    "main.lua"
}
\`\`\`

Cette configuration garantit que **zUI** est chargé avant votre script principal, afin de permettre son utilisation dans vos menus.

### 3. Installer les Dépendances

Avant de compiler la partie **React**, vous devez installer les dépendances nécessaires dans le répertoire **web**. Voici les étapes :

\`\`\`bash
cd zUI/web
npm install
\`\`\`

Cette commande installera toutes les dépendances nécessaires au fonctionnement de la partie **React** de **zUI**.

## 4. Compiler la Partie React

Après avoir installé les dépendances, vous devez compiler l'interface utilisateur basée sur **React**. Utilisez la commande suivante pour compiler le projet :

\`\`\`bash
npm run build
\`\`\`

Cela créera les fichiers compilés dans le dossier \`web/build\`, qui seront utilisés pour afficher les menus NUI dans **FiveM**.

## 5. Lancer la Resource

Une fois le build terminé et le **fxmanifest** correctement configuré, vous pouvez démarrer la resource sur votre serveur. Utilisez la commande suivante dans la console du serveur :

\`\`\`bash
ensure yourScript
\`\`\`

Cela lancera **votre script avec zUI** et vous pourrez commencer à l'utiliser dans vos scripts Lua.

---

## 6. Résumé des Étapes d'Installation

1. **Téléchargez** la release GitHub ou le \`.zip\` du répertoire.
2. **Déplacez** le dossier dans votre resource sur le serveur FiveM.
3. **Installez** les dépendances dans le répertoire \`web\` avec \`npm install\`.
4. **Compilez** la partie **React** avec \`npm run build\`.
5. **Ajoutez** les références à **zUI** dans votre \`fxmanifest.lua\`.
6. **Lancez** la resource avec \`ensure zUI\`.

---

## 7. En Cas de Problème

Si vous rencontrez des problèmes lors de l'installation ou de la configuration, plusieurs solutions s'offrent à vous :

- **Rejoignez notre serveur Discord** pour obtenir de l'aide : [Discord Support](https://discord.gg/zproject).
- **Regardez notre vidéo d'installation** pour un guide complet et visuel sur la procédure à suivre : [Voir le guide vidéo](https://www.youtube.com/lien_vers_la_video).

---

Vous êtes maintenant prêt à utiliser **zUI** pour créer des menus NUI élégants et optimisés sur votre serveur FiveM !`
    },
    {
      title: 'Menu',
      content: `Dans cette section, nous allons explorer comment utiliser **zUI** pour créer et gérer des menus NUI dans **FiveM**. Vous apprendrez à créer des menus et des sous-menus, à ajouter des éléments, et à gérer leur visibilité.

## Création d'un Menu

Pour créer un menu avec **zUI**, utilisez la fonction \`zUI.CreateMenu\`. Voici la syntaxe générale :

\`\`\`lua
local Menu = zUI.CreateMenu(Title, Subtitle, Description, Banner, Key, Description)
\`\`\`

### Paramètres

- **Title** _[string]_ : (Optionnel) Le titre du menu qui s'affiche en haut.
- **Subtitle** _[string]_ : (Optionnel) Le sous-titre du menu, affiché juste en dessous du titre.
- **Description** _[string]_: (Optionnel) La description du menu affichée dans la barre de description
- **Banner** _[string]_ : (Optionnel) Une URL vers une image qui sera utilisée comme bannière en haut du menu.
- **Key** _[string]_ : (Optionnel) La touche qui, si définie, permettra d'ouvrir le menu.
- **Description** _[string]_ : (Optionnel) Une description textuelle du menu qui peut être affichée à des fins d'information.

#### Exemple

\`\`\`lua
local Menu = zUI.CreateMenu("Mon Menu", "Sous-Titre", "Description", "https://example.com/banner.png", "F1", "Description de mon menu")
\`\`\`

## Création d'un Sous-Menu

Pour créer un sous-menu, utilisez la fonction \`zUI.CreateSubMenu\`. Voici la syntaxe :

\`\`\`lua
local SubMenu = zUI.CreateSubMenu(Parent, Title, Subtitle, Description, Banner)
\`\`\`

### Paramètres

- **Parent** _[zUI Instance]_ : Le menu principal auquel ce sous-menu sera rattaché.
- **Title** _[string]_ : (Optionnel) Le titre du sous-menu.
- **Subtitle** _[string]_ : (Optionnel) Le sous-titre du sous-menu.
- **Description** _[string]_ : (Optionnel) La description du sous-menu.
- **Banner** _[string]_ : (Optionnel) Une URL vers une image pour la bannière du sous-menu.

#### Exemple

\`\`\`lua
local SubMenu = zUI.CreateSubMenu(Menu, "Mon Sous-Menu", "Sous-Titre", "Description", "https://example.com/submenu_banner.png")
\`\`\`

## Ajout d'Items au Menu

Pour ajouter des éléments à votre menu, utilisez la méthode \`SetItems\`. Vous devez définir une fonction qui spécifie les éléments à ajouter au menu. Voici comment vous pouvez le faire :

\`\`\`lua
Menu:SetItems(function(Items)
    Items:AddSeparator("Voici comment ajouter un item :)")
end)
\`\`\`

### Types d'Items

- **Séparateur** \`AddSeparator\` : Ajoute un séparateur visuel.
- **Ligne** \`AddLine\` : Ajoute une ligne colorée.
- **Bouton** \`AddButton\` : Ajoute un bouton cliquable.
- **Bouton Lien** \`AddLinkButton\` : Ajoute un bouton qui redirige vers un certain lien.
- **Checkbox** \`AddCheckbox\` : Ajoute une checkbox que l'utilisateur peut cocher ou décocher.
- **Liste** \`AddList\` : Ajoute une liste déroulante avec des options.
- **Liste de couleurs** \`AddColorList\` : Ajoute une liste de couleurs.
- **Slider** \`AddSlider\` : Ajoute un slider.

## Gestion de la Visibilité du Menu

Si vous avez défini une touche (\`Key\`) lors de la création du menu, vous pouvez simplement appuyer sur cette touche pour ouvrir ou fermer le menu.

Si vous n'avez pas défini de touche, vous pouvez contrôler la visibilité du menu en utilisant la méthode suivante :

\`\`\`lua
Menu:SetVisible(not Menu:IsVisible())
\`\`\`

Cette commande permet d'inverser l'état actuel de visibilité du menu : si le menu est ouvert, il sera fermé, et inversement.

---

Avec ces informations, vous êtes maintenant prêt à créer et gérer des menus interactifs dans **FiveM** en utilisant **zUI**. N'hésitez pas à explorer toutes les fonctionnalités offertes pour personnaliser vos menus selon vos besoins.`
    }
  ]
};

export default zUIDocumentation;