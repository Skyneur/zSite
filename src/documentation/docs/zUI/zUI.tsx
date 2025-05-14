import { Documentation } from '../../types';
import { images } from './images';

const zUIDocumentation: Documentation = {
  id: 'zui',
  header: images.header,
  developers: [
    {
      name: 'Soren',
      avatar: images.avatar,
    },
    {
      name: 'Jules',
      avatar: images.avatar,
    },
    {
      name: 'Skyneur',
      avatar: images.avatar,
    },
  ],
  name: 'zUI',
  description:
    'zUI est une bibliothèque avancée pour créer des menus NUI dans FiveM, alliant sobriété, optimisation et esthétique.',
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

<img src="${images.examples}" alt="Exemples de zUI" style="max-width: 100%;" />`,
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
- **Regardez notre vidéo d'installation** pour un guide complet et visuel sur la procédure à suivre : [Voir le guide vidéo](https://urls.fr/41hzA).

---

Vous êtes maintenant prêt à utiliser **zUI** pour créer des menus NUI élégants et optimisés sur votre serveur FiveM !`,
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

Avec ces informations, vous êtes maintenant prêt à créer et gérer des menus interactifs dans **FiveM** en utilisant **zUI**. N'hésitez pas à explorer toutes les fonctionnalités offertes pour personnaliser vos menus selon vos besoins.`,
    },
    {
      title: 'Items',
      content: `Les menus zUI peuvent contenir plusieurs types d'éléments interactifs qui permettent aux utilisateurs d'effectuer diverses actions. Cette section présente tous les types d'éléments disponibles et comment les utiliser.`,
      subsections: [
        {
          title: 'Séparateur',
          content: `## Séparateur

Les séparateurs dans **zUI** sont des éléments visuels utilisés pour diviser et organiser les éléments dans un menu. Ils aident à améliorer la lisibilité et à structurer l'interface utilisateur. Vous pouvez ajouter des séparateurs à vos menus en utilisant la fonction \`zUI:AddSeparator\`. Voici comment les créer et les personnaliser.

### Fonction \`AddSeparator\`

La syntaxe pour ajouter un séparateur est la suivante :

\`\`\`lua
zUI:AddSeparator(Title, Position)
\`\`\`

### Paramètres

- **Title** _[string]_ : Le texte qui s'affiche sur le séparateur. C'est le titre du séparateur.
- **Position** _[string]_ : (Optionnel) La position du séparateur dans le menu. Peut être \`"left"\`, \`"center"\`, ou \`"right"\`. Par défaut, il est centré.

### Exemple de Création de Séparateur

Voici un exemple illustrant la création d'un séparateur avec **zUI** :

\`\`\`lua
Menu:SetItems(function(Items)
    Items:AddSeparator(
        "Séparateur de Section", -- Title
        "center" -- Position (facultatif, ici centré)
    )
end)
\`\`\`

### Explication

1. **Title** : "Séparateur de Section" est le texte affiché sur le séparateur. Il aide à identifier ou à nommer des sections dans le menu.
2. **Position** : La position du séparateur dans le menu. Les options disponibles sont :
   - \`"left"\` : Positionne le séparateur à gauche.
   - \`"center"\` : Positionne le séparateur au centre (valeur par défaut).
   - \`"right"\` : Positionne le séparateur à droite.

### Exemple Visuel

Voici à quoi peut ressembler un séparateur dans l'interface utilisateur de **zUI** :

<img src="${images.separator}" alt="Séparateur" style="max-width: 100%;" />

### Bonnes pratiques

- Utilisez les séparateurs pour organiser clairement les options de votre menu
- Privilégiez des textes courts et descriptifs
- Espacez votre menu avec des séparateurs pour améliorer la lisibilité
- Vous pouvez utiliser des caractères spéciaux pour styliser vos séparateurs

### Note

Les séparateurs ne sont pas interactifs et ne peuvent pas déclencher d'événements comme \`onSelected\` ou \`onActive\`.`,
        },
        {
          title: 'Ligne',
          content: `## Ligne

Les lignes dans **zUI** sont des éléments visuels utilisés pour ajouter des séparations horizontales dans vos menus. Elles peuvent être utilisées pour séparer visuellement les différentes sections ou pour améliorer l'organisation de l'interface utilisateur. Vous pouvez ajouter des lignes à vos menus en utilisant la fonction \`zUI:AddLine\`. Voici comment les créer et les personnaliser.

### Fonction \`AddLine\`

La syntaxe pour ajouter une ligne est la suivante :

\`\`\`lua
zUI:AddLine(Colors)
\`\`\`

### Paramètres

- **Colors** _[table | nil]_ : (Optionnel) Un tableau de couleurs pour personnaliser l'apparence de la ligne. Si aucune couleur n'est spécifiée, la ligne utilise les couleurs par défaut.

### Exemple de Création de Ligne

Voici un exemple illustrant la création d'une ligne avec **zUI** :

\`\`\`lua
Menu:SetItems(function(Items)
    Items:AddLine(
        { "#ff0000", "#00ff00", "#0000ff" } -- Colors (couleurs de la ligne)
    )
end)
\`\`\`

### Explication

1. **Colors** : Un tableau de couleurs pour personnaliser l'apparence de la ligne. Chaque couleur est définie en format hexadécimal.
   - Exemple : \`{ "#ff0000", "#00ff00", "#0000ff" }\` pour une ligne avec des dégradés de rouge, vert et bleu.

### Exemple Visuel

Voici à quoi peut ressembler une ligne dans l'interface utilisateur de **zUI** :

<img src="${images.line}" alt="Ligne" style="max-width: 100%;" />

### Combinaisons de couleurs

Vous pouvez créer différents styles de lignes en jouant sur les couleurs RGB :

\`\`\`lua
-- Ligne rouge zUI
Items:AddLine({ color = {r = 255, g = 56, b = 55} })

-- Ligne verte
Items:AddLine({ color = {r = 0, g = 255, b = 0} })

-- Ligne bleue
Items:AddLine({ color = {r = 0, g = 0, b = 255} })

-- Ligne jaune
Items:AddLine({ color = {r = 255, g = 255, b = 0} })

-- Ligne blanche
Items:AddLine({ color = {r = 255, g = 255, b = 255} })

-- Ligne grise
Items:AddLine({ color = {r = 128, g = 128, b = 128} })
\`\`\`

### Note

Les lignes ne sont pas interactives et servent uniquement à organiser visuellement votre menu.`,
        },
        {
          title: 'Bouton',
          content: `## Bouton

Les boutons dans **zUI** sont des éléments interactifs essentiels qui permettent aux utilisateurs de réaliser des actions lorsqu'ils sont cliqués. Vous pouvez ajouter des boutons à vos menus en utilisant la fonction \`Items:AddButton\`. Voici comment les créer et les personnaliser.

### Fonction \`AddButton\`

La syntaxe pour ajouter un bouton est la suivante :

\`\`\`lua
Items:AddButton(Title, Description, Styles, Action, Submenu)
\`\`\`

### Paramètres

- **Title** _[string]_ : Le texte qui s'affiche sur le bouton. C'est le titre du bouton.
- **Description** _[string]_ : (Optionnel) Une brève description ou un sous-titre pour le bouton, affiché en dessous du titre.
- **Styles** _[table]_ : Un tableau optionnel pour personnaliser l'apparence du bouton.
- **Action** _[function(onSelected, onHovered)]_ : Action à exécuter lorsque le bouton est actionné.
  Cette fonction prend deux paramètres :
  - \`onSelected\` (vrai si le bouton a été sélectionné)
  - \`onHovered\` (vrai si le bouton est survolé).
- **Submenu** _[zUI Instance]_ : (Optionnel) Un sous-menu à ouvrir lorsque le bouton est cliqué. Si aucun sous-menu n'est spécifié, le bouton exécute uniquement l'action définie.

### Exemple de Création de Bouton

Voici un exemple illustrant la création d'un bouton avec **zUI** :

\`\`\`lua
Menu:SetItems(function(Items)
    Items:AddButton(
        "Ouvrir Carte", -- Title
        "Accédez à la carte du jeu", -- Description
        { RightLabel = "→" }, -- Styles
        function(onSelected, onHovered)
            if onSelected then
                -- Code à exécuter lorsque le bouton est sélectionné
                print("Carte ouverte!")
            end
        end,
        nil -- Submenu (aucun sous-menu pour ce bouton)
    )
end)
\`\`\`

### Explication

1. **Title** : "Ouvrir Carte" est le texte affiché sur le bouton.
2. **Description** : "Accédez à la carte du jeu" fournit une brève description du bouton.
3. **Styles** : Propriétés de style à ajouter au menu.
   - **IsDisabled** _[boolean]_ : Définir l'êtat du bouton (s'il est désactivé ou pas).
   - **Color** _[string]_ : Définir la couleur du bouton.
   - **RightLabel** _[string]_ : Ajouter un texte sur la droite du bouton.
   - **RightBadge** _[string]_ : Ajouter un badge sur la droite du bouton.
   - **LeftBadge** _[string]_ : Ajouter un badge sur la gauche du bouton.
4. **Action** : La fonction spécifiée dans \`Action\` s'exécute lorsque le bouton est sélectionné. Ici, elle affiche "Carte ouverte!" dans la console lorsque le bouton est cliqué.
5. **Submenu** : Comme \`Submenu\` est défini sur \`nil\`, le bouton n'ouvre pas de sous-menu mais seulement exécute l'action.

### Exemple Visuel

Voici à quoi peut ressembler un bouton dans l'interface utilisateur de **zUI** :

<img src="${images.button}" alt="Bouton" style="max-width: 100%;" />

### Bonnes pratiques

- Utilisez des labels courts et clairs
- Ajoutez des descriptions détaillées pour expliquer les fonctionnalités complexes
- Utilisez des badges pour améliorer la compréhension visuelle
- Profitez des événements \`onActive\` pour donner un retour immédiat à l'utilisateur
- Utilisez des couleurs pour hiérarchiser ou mettre en évidence certaines options`,
        },
        {
          title: 'Bouton lien',
          content: `## Bouton Lien

Les boutons lien dans **zUI** sont des éléments interactifs qui redirigent les utilisateurs vers une URL lorsqu'ils sont cliqués. Ils sont utiles pour ajouter des liens externes ou des pages web à vos menus. Vous pouvez ajouter des boutons lien à vos menus en utilisant la fonction \`zUI:AddLinkButton\`. Voici comment les créer et les personnaliser.

### Fonction \`AddLinkButton\`

La syntaxe pour ajouter un bouton lien est la suivante :

\`\`\`lua
zUI:AddLinkButton(Title, Description, Styles, Link)
\`\`\`

### Paramètres

- **Title** _[string]_ : Le texte qui s'affiche sur le bouton. C'est le titre du bouton.
- **Description** _[string]_ : (Optionnel) Une brève description ou un sous-titre pour le bouton, affiché en dessous du titre.
- **Styles** _[table]_ : Un tableau pour personnaliser l'apparence du bouton.
- **Link** _[string]_ : L'URL vers laquelle le bouton doit rediriger lorsqu'il est cliqué.

### Exemple de Création de Bouton Lien

Voici un exemple illustrant la création d'un bouton lien avec **zUI** :

\`\`\`lua
Menu:SetItems(function(Items)
    Items:AddLinkButton(
        "Visiter notre site", -- Title
        "Cliquez ici pour accéder à notre site web", -- Description
        { Color = "#00aaff" }, -- Styles
        "https://www.example.com" -- Link
    )
end)
\`\`\`

### Explication

1. **Title** : "Visiter notre site" est le texte affiché sur le bouton.
2. **Description** : "Cliquez ici pour accéder à notre site web" fournit une brève description du bouton.
3. **Styles** : Propriétés de style à ajouter au bouton.
   - **IsDisabled** _[boolean]_ : Détermine si le bouton est désactivé.
   - **Color** _[string]_ : Définit la couleur du bouton.
4. **Link** : L'URL spécifiée dans \`Link\` est celle vers laquelle le bouton redirigera lorsqu'il est cliqué. Ici, il redirige vers "https://www.example.com".

### Exemple Visuel

Voici à quoi peut ressembler un bouton lien dans l'interface utilisateur de **zUI** :

<img src="${images.linkButton}" alt="Liens" style="max-width: 100%;" />

### Bonnes pratiques

- Utilisez \`ARROW_RIGHT\` comme badge pour indiquer la navigation vers un sous-menu
- Utilisez \`ARROW_LEFT\` pour les boutons de retour
- Ajoutez toujours un moyen de revenir au menu précédent
- Gardez une hiérarchie de navigation cohérente
- Utilisez des descriptions claires pour indiquer ce que contient le menu cible`,
        },
        {
          title: 'Liste',
          content: `## Liste

Les listes dans **zUI** permettent aux utilisateurs de sélectionner parmi plusieurs options. Elles sont idéales pour offrir des choix dynamiques ou pour afficher des éléments dans vos menus. Vous pouvez ajouter des listes à vos menus en utilisant la fonction \`zUI:AddList\`. Voici comment les créer et les personnaliser.

### Fonction \`AddList\`

La syntaxe pour ajouter une liste est la suivante :

\`\`\`lua
zUI:AddList(Title, Description, Items, Styles, Action)
\`\`\`

### Paramètres

- **Title** _[string]_ : Le texte qui s'affiche en haut de la liste. C'est le titre de la liste.
- **Description** _[string]_ : (Optionnel) Une brève description ou un sous-titre pour la liste, affiché en dessous du titre.
- **Items** _[table]_ : Un tableau des éléments disponibles dans la liste. Chaque élément est une option que l'utilisateur peut sélectionner.
- **Styles** _[table]_ : Un tableau pour personnaliser l'apparence de la liste.
- **Action** _[function(onSelected, onHovered, onListChange, index)]_ : Action à exécuter lorsque l'utilisateur interagit avec la liste. Cette fonction prend quatre paramètres :
  - \`onSelected\` (vrai si un élément de la liste est sélectionné)
  - \`onHovered\` (vrai si un élément de la liste est survolé)
  - \`onListChange\` (vrai si la liste a été modifiée)
  - \`index\` (index de l'élément sélectionné dans la liste)

### Exemple de Création de Liste

Voici un exemple illustrant la création d'une liste avec **zUI** :

\`\`\`lua
local currentIndex = 0
Menu:SetItems(function(Items)
    Items:AddList(
        "Choisissez une couleur", -- Title
        "Sélectionnez votre couleur préférée", -- Description
        currentIndex, -- Index Actuel
        { "Rouge", "Vert", "Bleu" }, -- Items
        { RightLabel = "→", Color = "#ffffff" }, -- Styles
        function(onSelected, onHovered, onListChange, index)
            if onSelected then
                print("Couleur sélectionnée : " .. ListItems[index])
            end
            if onListChange then
                currentIndex = index
            end
        end -- Action
    )
end)
\`\`\`

### Explication

1. **Title** : "Choisissez une couleur" est le texte affiché en haut de la liste.
2. **Description** : "Sélectionnez votre couleur préférée" fournit une brève description de la liste.
3. **Items** : \`{ "Rouge", "Vert", "Bleu" }\` est un tableau des options disponibles dans la liste.
4. **Styles** : Propriétés de style à ajouter à la liste.
   - **IsDisabled** _[boolean]_ : Détermine si la liste est désactivée.
   - **Color** _[string]_ : Définit la couleur de la liste.
   - **RightLabel** _[string]_ : Ajoute un texte à droite de la liste.
   - **RightBadge** _[string]_ : Ajoute un badge à droite de la liste.
   - **LeftBadge** _[string]_ : Ajoute un badge à gauche de la liste.
5. **Action** : La fonction spécifiée dans \`Action\` s'exécute lorsque l'utilisateur interagit avec la liste. Ici, elle affiche la couleur sélectionnée dans la console.

### Exemple Visuel

Voici à quoi peut ressembler une liste dans l'interface utilisateur de **zUI** :

<img src="${images.list}" alt="Listes" style="max-width: 100%;" />

### Navigation circulaire

Par défaut, les listes zUI permettent une navigation circulaire. Cela signifie que :
- Si vous êtes sur le premier élément et que vous allez à gauche, vous arriverez au dernier élément
- Si vous êtes sur le dernier élément et que vous allez à droite, vous reviendrez au premier élément

### Bonnes pratiques

- Limitez le nombre d'options dans une liste (idéalement moins de 10)
- Utilisez des descriptions claires pour expliquer l'impact du choix
- Exploitez l'événement \`onChanged\` pour donner un feedback immédiat à l'utilisateur
- Regroupez les listes apparentées
- Assurez-vous que les options sont clairement distinctes les unes des autres`,
        },
        {
          title: 'Checkbox',
          content: `## Checkbox

Les checkboxes dans **zUI** permettent aux utilisateurs de sélectionner ou désélectionner des options, offrant ainsi un moyen interactif pour gérer les états binaires dans vos menus. Vous pouvez ajouter des checkboxes à vos menus en utilisant la fonction \`zUI:AddCheckbox\`. Voici comment les créer et les personnaliser.

### Fonction \`AddCheckbox\`

La syntaxe pour ajouter une checkbox est la suivante :

\`\`\`lua
zUI:AddCheckbox(Title, Description, State, Styles, Action)
\`\`\`

### Paramètres

- **Title** _[string]_ : Le texte qui s'affiche à côté de la checkbox. C'est le titre de la checkbox.
- **Description** _[string | nil]_ : (Optionnel) Une brève description ou un sous-titre pour la checkbox, affiché en dessous du titre.
- **State** _[boolean]_ : L'état initial de la checkbox (cochée ou décochée).
- **Styles** _[table]_ : Un tableau optionnel pour personnaliser l'apparence de la checkbox.
- **Action** _[function(onSelected, onHovered)]_ : Action à exécuter lorsque la checkbox est sélectionnée ou survolée. Cette fonction prend deux paramètres :
  - \`onSelected\` (vrai si la checkbox a été sélectionnée)
  - \`onHovered\` (vrai si la checkbox est survolée).

### Exemple de Création de Checkbox

Voici un exemple illustrant la création d'une checkbox avec **zUI** :

\`\`\`lua
local CheckboxState = false

Menu:SetItems(function(Items)
    Items:AddCheckbox(
        "Titre", -- Title
        "Description", -- Description
        CheckboxState, -- État initial
        {}, -- Styles (aucun style spécifique pour cet exemple)
        function(onSelected, onHovered)
            if onSelected then
                -- Inverse l'état de la checkbox lorsqu'elle est sélectionnée
                CheckboxState = not CheckboxState
                print("Checkbox état : " .. tostring(CheckboxState))
            end
        end
    )
end)
\`\`\`

### Explication

1. **Title** : "Titre" est le texte affiché à côté de la checkbox.
2. **Description** : "Description" fournit une brève explication ou un sous-titre pour la checkbox.
3. **State** : \`CheckboxState\` détermine si la checkbox est initialement cochée ou non.
4. **Styles** : Vous pouvez personnaliser l'apparence de la checkbox en ajoutant des éléments dans le tableau \`Styles\`. Pour cet exemple, aucun style spécifique n'est utilisé.
5. **Action** : La fonction spécifiée dans \`Action\` s'exécute lorsque la checkbox est sélectionnée. Ici, elle inverse l'état de la checkbox et affiche l'état actuel dans la console.

### Exemple Visuel

Voici à quoi peut ressembler une checkbox dans l'interface utilisateur de **zUI** :

<img src="${images.checkbox}" alt="Checkbox" style="max-width: 100%;" />

### Bonnes pratiques

- Utilisez des labels affirmatifs plutôt que négatifs (ex: "Activer les notifications" au lieu de "Désactiver les notifications")
- Assurez-vous que l'état initial de la checkbox reflète l'état réel du paramètre
- Donnez un feedback visuel ou sonore lorsque l'utilisateur change l'état
- Sauvegardez les préférences utilisateur pour les conserver entre les sessions
- Utilisez des descriptions claires pour expliquer ce que le paramètre active ou désactive`,
        },
        {
          title: 'Features',
          content: `## Vue d'ensemble des éléments de zUI

Les éléments (ou "items") sont les composants de base qui constituent vos menus zUI. Ils permettent l'interaction avec l'utilisateur et offrent différentes fonctionnalités selon vos besoins. Chaque type d'élément a été conçu pour répondre à un cas d'utilisation spécifique, de la simple affichage d'informations jusqu'à la sélection de valeurs complexes.

### Structure commune

Tous les éléments de zUI partagent une structure de base similaire :

\`\`\`lua
Menu:SetItems(function(Items)
    Items:Add[TypeItem]({
        -- Propriétés communes
        label = "Titre de l'élément",
        description = "Description détaillée de l'élément",
        rightLabel = "Texte à droite (optionnel)",
        badge = "BADGE_NAME", -- Badge optionnel
        
        -- Propriétés spécifiques à chaque type d'élément
        ...
        
        -- Événements
        onSelected = function()
            -- Action lorsque l'élément est sélectionné
        end,
        onActive = function()
            -- Action lorsque l'élément est actif (survolé)
        end
    })
end)
\`\`\`

### Badges disponibles

Les badges sont de petites icônes qui peuvent être ajoutées à vos éléments pour une meilleure visualisation. zUI propose une large gamme de badges prédéfinis :

- Navigation : \`ARROW_LEFT\`, \`ARROW_RIGHT\`
- États : \`BOX_TICK_A\`, \`BOX_CROSS_B\`, \`TICK_ICON\`, \`ALERT_TRIANGLE\`
- Items : \`CASH\`, \`SPEC_ITEM_COKE\`, \`SPEC_ITEM_WEED\`, etc.
- Et bien d'autres...

### Événements communs

- \`onSelected\` : Déclenché lorsque l'utilisateur sélectionne l'élément (appuie sur Entrée)
- \`onActive\` : Déclenché lorsque l'élément est actif (survolé par la sélection)
- \`onChanged\` : Déclenché lorsque la valeur d'un élément change (pour les listes, sliders, etc.)

### Personnalisation visuelle

Vous pouvez personnaliser l'apparence de la plupart des éléments en ajustant :
- Les couleurs (avec le format RGB)
- Les badges
- Les labels à droite et à gauche
- Les descriptions

Explorez les sections suivantes pour découvrir chaque type d'élément en détail.`,
        },
        {
          title: 'Liste de couleurs',
          content: `## Liste de Couleurs

La fonction **\`AddColorList\`** dans **zUI** permet d'ajouter une liste de couleurs personnalisable à vos menus. Cette fonctionnalité est idéale pour offrir des options colorées, telles que des thèmes ou des choix de personnalisation visuelle. Voici comment utiliser cette fonction pour enrichir vos menus.

### Fonction \`AddColorList\`

La syntaxe pour ajouter une liste de couleurs est la suivante :

\`\`\`lua
zUI:AddColorList(Title, Description, Index, Items, Styles, Action)
\`\`\`

### Paramètres

- **Title** _[string | number]_ : Le titre affiché en haut de la liste.
- **Description** _[string | number | nil]_ : (Optionnel) Une description qui apparaît sous le titre.
- **Index** _[number]_ : L'index initial sélectionné dans la liste.
- **Items** _[table]_ : Un tableau contenant les couleurs disponibles. Chaque élément représente une couleur.
- **Styles** _[table]_ : Des éléments pour personnaliser l'apparence de la liste. Ces styles incluent :
  - **IsDisabled** _[boolean]_ : Indique si la liste est désactivée.
  - **LeftBadge** _[BadgeName]_ : Affiche un badge à gauche de la liste.
  - **Color** _[string]_ : Détermine la couleur principale du texte.
- **Action** _[function(onSelected, onHovered, onListChange, index)]_ : Une fonction qui s'exécute lorsque l'utilisateur interagit avec la liste. Cette fonction reçoit les paramètres suivants :
  - \`onSelected\` (vrai si un élément est sélectionné)
  - \`onHovered\` (vrai si un élément est survolé)
  - \`onListChange\` (vrai si la sélection a changé)
  - \`index\` (index de l'élément sélectionné)

### Exemple de Création d'une Liste de Couleurs

Voici un exemple illustrant l'ajout d'une liste de couleurs dans un menu :

\`\`\`lua
local currentIndex = 0
Menu:SetItems(function(Items)
    Items:AddColorList(
        "Choisissez une couleur",
        "Personnalisez votre thème",
        currentIndex,
        { "Rouge", "Vert", "Bleu", "Jaune", "Violet" },
        { IsDisabled = false, LeftBadge = "Star", Color = "#ff0000" },
        function(onSelected, onHovered, onListChange, index)
            if onListChange then
                currentIndex = index
            end
        end
    )
end)
\`\`\`

### Explication

1. **Title** : "Choisissez une couleur" est le titre affiché en haut de la liste.
2. **Description** : "Personnalisez votre thème" est la description affichée sous le titre.
3. **Index** : \`0\` indique que l'élément initialement sélectionné est "Rouge".
4. **Items** : \`{ "Rouge", "Vert", "Bleu", "Jaune", "Violet" }\` définit les couleurs disponibles dans la liste.
5. **Styles** : Ces styles incluent :
   - **IsDisabled** : La liste est interactive car \`false\`.
   - **LeftBadge** : Ajoute un badge "Star" à gauche de la liste.
   - **Color** : Utilise le code couleur rouge \`"#ff0000"\`.
6. **Action** : La fonction affiche dans la console les couleurs sélectionnées ou confirmées.

### Palette de couleurs personnalisée

Vous pouvez créer des palettes personnalisées selon vos besoins :

\`\`\`lua
-- Palette de couleurs métalliques
local metallicColors = {
    {r = 192, g = 192, b = 192},  -- Argent
    {r = 212, g = 175, b = 55},   -- Or
    {r = 184, g = 115, b = 51},   -- Bronze
    {r = 83, g = 104, b = 149},   -- Acier bleuté
    {r = 181, g = 166, b = 66},   -- Laiton
}

-- Palette de couleurs pastel
local pastelColors = {
    {r = 255, g = 209, b = 220},  -- Rose pastel
    {r = 174, g = 198, b = 207},  -- Bleu pastel
    {r = 119, g = 221, b = 119},  -- Vert pastel
    {r = 253, g = 253, b = 150},  -- Jaune pastel
    {r = 211, g = 211, b = 211}   -- Gris pastel
}

-- Palette de couleurs néon
local neonColors = {
    {r = 255, g = 41, b = 41},    -- Rouge néon
    {r = 41, g = 255, b = 41},    -- Vert néon
    {r = 41, g = 41, b = 255},    -- Bleu néon
    {r = 255, g = 255, b = 41},   -- Jaune néon
    {r = 255, g = 41, b = 255}    -- Rose néon
}
\`\`\`

### Bonnes pratiques

- Limitez le nombre de couleurs pour éviter de surcharger l'interface
- Organisez les couleurs de manière logique (ex: du plus clair au plus foncé)
- Utilisez l'événement \`onChanged\` pour une prévisualisation en temps réel
- Considérez l'ajout de noms de couleurs dans la description pour une meilleure accessibilité
- Si possible, regroupez les couleurs par thème ou par utilisation`,
        },
        {
          title: 'Slider',
          content: `## Slider

Les curseurs dans **zUI** permettent d'ajouter des contrôles de type slider à vos menus, offrant une manière intuitive d'ajuster des valeurs numériques, telles que des volumes, des niveaux ou des options de personnalisation. Voici comment configurer et utiliser la fonction **\`AddSlider\`**.

### Fonction \`AddSlider\`

La syntaxe pour ajouter un curseur est la suivante :

\`\`\`lua
zUI:AddSlider(Title, Description, Percentage, Step, Styles, Action)
\`\`\`

### Paramètres

- **Title** _[string]_ : Le titre affiché au-dessus du curseur.
- **Description** _[string | number | nil]_ : (Optionnel) Une description ou un sous-titre affiché sous le titre.
- **Percentage** _[number | nil]_ : (Optionnel) La valeur initiale du curseur, exprimée en pourcentage (0-100). La valeur par défaut est \`100\`.
- **Step** _[number]_ : La valeur d'incrément ou de décrément à chaque ajustement.
- **Styles** _[table]_ : Un tableau contenant les styles pour personnaliser le curseur :
  - **IsDisabled** _[boolean]_ : Désactive le curseur si \`true\`.
  - **Color** _[string]_ : Détermine la couleur principale du curseur.
  - **ShowPercentage** _[boolean]_ : Affiche ou masque le pourcentage actuel sur le curseur.
- **Action** _[function(onSelected, onHovered, onChange, percentage)]_ : Une fonction à exécuter lorsque l'utilisateur interagit avec le curseur. Cette fonction reçoit les paramètres suivants :
  - \`onSelected\` (vrai si l'utilisateur valide le curseur)
  - \`onHovered\` (vrai si le curseur est survolé)
  - \`onChange\` (vrai si la valeur du curseur a changé)
  - \`percentage\` (la nouvelle valeur du curseur en pourcentage)

### Exemple de Création d'un Curseur

Voici un exemple d'utilisation de la fonction **\`AddSlider\`** pour ajouter un curseur à un menu :

\`\`\`lua
local currentPercentage = 0
Menu:SetItems(function(Items)
    Items:AddSlider(
        "Volume général",
        "Ajustez le volume principal",
        currentPercentage,
        5,
        { IsDisabled = false, Color = "#00ff00", ShowPercentage = true },
        function(onSelected, onHovered, onChange, percentage)
            if onChange then
                currentPercentage = percentage
            end
        end
    )
end)
\`\`\`

### Explication

1. **Title** : "Volume général" s'affiche comme titre du curseur.
2. **Description** : "Ajustez le volume principal" fournit des informations supplémentaires.
3. **Percentage** : \`currentPercentage\` indique que le curseur démarre à 0%.
4. **Step** : \`5\` signifie que chaque ajustement augmente ou diminue la valeur de 5%.
5. **Styles** :
   - **IsDisabled** : Le curseur est actif car \`false\`.
   - **Color** : La couleur principale est définie sur \`"#00ff00"\` (vert).
   - **ShowPercentage** : Le pourcentage actuel est affiché.
6. **Action** : La fonction réagit aux changements (\`onChange\`) ou à la confirmation (\`onSelected\`) de l'utilisateur.

### Affichage des valeurs du slider

Par défaut, les sliders de zUI affichent la valeur actuelle à droite de l'élément. Cette valeur est mise à jour en temps réel lorsque l'utilisateur déplace le curseur.

Pour des affichages personnalisés, vous pouvez modifier la description en fonction de la valeur :

\`\`\`lua
Items:AddSlider({
    label = "Distance de la caméra",
    description = function(value)
        if value < 30 then
            return "Très proche - Idéal pour les intérieurs"
        elseif value < 60 then
            return "Distance moyenne - Pour un gameplay équilibré"
        else
            return "Grande distance - Pour des vues panoramiques"
        end
    end,
    min = 0,
    max = 100,
    step = 5,
    value = 50,
    onChanged = function(value)
        SetCameraDistance(value / 10)
    end
})
\`\`\`

### Bonnes pratiques

- Choisissez des valeurs min/max appropriées pour votre paramètre
- Utilisez un pas (step) qui offre suffisamment de précision sans être trop fin
- Donnez un feedback visuel ou sonore lors des changements
- Utilisez \`onChanged\` pour une prévisualisation en temps réel
- Utilisez \`onSelected\` pour la sauvegarde finale des paramètres
- Ajoutez des unités dans la description ou les labels (%, ms, km/h, etc.)
- Considérez l'utilisation de descriptions dynamiques qui changent avec la valeur`,
        },
      ],
    },
  ],
};

export default zUIDocumentation;
