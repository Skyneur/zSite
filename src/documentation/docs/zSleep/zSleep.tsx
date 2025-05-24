import { Documentation } from '../../types';
import { images } from './images';

const zSleepDocumentation: Documentation = {
  id: 'zsleep',
  header: images.header,
  developers: [
    {
      name: 'Soren',
      avatar: images.avatar,
    },
  ],
  name: 'zSleep',
  description:
    'zSleep est un script immersif pour FiveM qui permet aux joueurs de faire dormir leur personnage n\'importe où, avec une gestion intelligente des déconnexions.',
  version: '1.0.0',
  lastUpdate: '2023-11-15',
  githubUrl: 'https://github.com/ZProject-Official/zSleep',
  sections: [
    {
      title: 'Introduction',
      content: `Bienvenue dans la documentation officielle de **zSleep**, le script de sommeil ultime pour les administrateurs de serveurs FiveM. Avec zSleep, offrez à votre communauté de nouvelles possibilités immersives grâce à une mécanique de sommeil réaliste et intuitive.

## À propos de zSleep

**zSleep** a été conçu pour enrichir l'expérience des serveurs de roleplay sur FiveM. Ce script permet à vos joueurs de faire dormir leur personnage n'importe où, que ce soit au sol ou à l'intérieur d'un véhicule. En cas de déconnexion alors qu'un joueur est porté ou à l'intérieur d'un véhicule, il reprendra sa place exacte à son retour. Le script est entièrement configurable, permettant aux administrateurs de l'adapter parfaitement aux besoins de leur serveur.

## Fonctionnalités principales

- **Sommeil réaliste** : Les joueurs peuvent dormir au sol ou dans les véhicules
- **Persistance des positions** : Les joueurs conservent leur position après une déconnexion
- **Système de transport** : Les joueurs peuvent porter d'autres personnages endormis
- **Hautement configurable** : Adapté à tous types de serveurs roleplay
- **Compatible avec plusieurs frameworks** : Support pour ESX et QBCore

## Contenu de la Documentation

Cette documentation inclut :

- Les étapes détaillées pour installer et configurer zSleep sur votre serveur.

Notre objectif est de fournir une documentation claire et complète pour garantir une intégration réussie de zSleep sur votre serveur.

## Contribuez à l'Amélioration

Nous nous efforçons de maintenir cette documentation à jour et pertinente. Si vous remarquez des informations incomplètes ou des erreurs, **nous vous invitons à ouvrir un ticket sur notre serveur Discord [Support zSleep]**. Votre retour est essentiel pour améliorer notre support.

## Rejoignez-nous sur Discord

Pour toute question ou assistance concernant l'installation et l'utilisation de zSleep, rejoignez notre [serveur Discord](https://discord.gg/zproject). C'est également le lieu idéal pour échanger avec d'autres administrateurs, partager vos retours, et suivre les dernières mises à jour de zSleep.`,
    },
    {
      title: 'Installation',
      content: `Ce guide d'installation de **zSleep** s'adresse aux administrateurs de serveurs FiveM et détaille les étapes nécessaires pour installer et configurer le script selon vos besoins.

## 1. Prérequis

Avant de commencer l'installation, assurez-vous d'avoir :

- Un serveur FiveM opérationnel
- Accès à la base de données MySQL de votre serveur
- Connaissances de base en configuration de scripts et édition de fichiers \`.lua\`
- Un framework compatible (ESX ou QBCore)

## 2. Télécharger zSleep

La première étape consiste à récupérer les fichiers du script :

1. Obtenez le script zSleep via le lien fourni après votre achat
2. Extrayez le fichier \`.zip\` téléchargé
3. Copiez le dossier \`zSleep\` dans le répertoire \`resources\` de votre serveur FiveM

> ⚠️ **Important** : Assurez-vous que zSleep démarre après **oxmysql** mais avant votre **multicharacter** (si applicable)

## 3. Configurer la Base de Données

zSleep nécessite une configuration de base de données pour fonctionner correctement :

1. Ouvrez le fichier \`.sql\` situé dans le dossier \`zSleep\`
2. Connectez-vous à votre base de données MySQL (via un outil comme phpMyAdmin ou tout autre client SQL)
3. Importez le fichier \`.sql\` afin de créer les tables nécessaires au bon fonctionnement de zSleep

> **Note importante** : Vérifiez que la base de données est bien liée à votre serveur dans le \`server.cfg\`

## 4. Configurer le Script

La configuration de zSleep se fait principalement via le fichier \`config.lua\` :

1. Accédez au fichier \`config.lua\` dans le dossier \`zSleep\`
2. Adaptez la configuration selon vos besoins :

\`\`\`lua
local Config <const> = {
    Framework = "esx", -- esx ou qbcore
    Locale = "fr",
    LogoutEvent = "",
    Carry = {
        isEnabled = true,
        commandName = "carry",
        targetEvent = "",
        key = "RCONTROL",
        maxRadius = 5
    },
    Animations = {
        ["sleeping"] = {
            dictionnary = "timetable@tracy@sleep@",
            animation = "idle_c"
        },
        ["gettingUp"] = {
            dictionnary = "get_up@sat_on_floor@to_stand",
            animation = "getup_0"
        },
        ["sleepingInCar"] = {
            dictionnary = "random@car_sleeping",
            animation = "sleeping_idle"
        }
    },
    Peds = {
        alpha = true,
        invincible = true,
        collision = false
    },
    SendNotification = function(message)
        local ESX = exports["es_extended"]:getSharedObject()
        ESX.ShowNotification(message)
    end
}

_ENV.Config = Config
\`\`\`

### Options de Configuration

Voici les différentes sections à configurer :

#### Paramètres Généraux

- **Framework** : Choisissez entre "esx" ou "qbcore" selon votre serveur
- **Locale** : Définissez la langue du script (par exemple "fr" pour français)
- **LogoutEvent** : Événement déclenché lors de la déconnexion d'un joueur (notamment utile pour les scripts multicharacter)

#### Section Carry (Transport)

- **isEnabled** : Active ou désactive la fonctionnalité de transport
- **commandName** : Nom de la commande pour porter un joueur
- **targetEvent** : Événement pour le système de ciblage (si applicable)
- **key** : Touche utilisée pour porter un joueur
- **maxRadius** : Distance maximale pour porter un joueur

#### Animations

Personnalisez les animations pour chaque action :
- **sleeping** : Animation de sommeil au sol
- **gettingUp** : Animation pour se lever
- **sleepingInCar** : Animation de sommeil dans un véhicule

#### Réglages des Peds

- **alpha** : Gère la transparence des Peds
- **invincible** : Détermine si les Peds sont invulnérables
- **collision** : Active ou désactive la collision des Peds

#### Notifications

La fonction \`SendNotification\` vous permet de personnaliser les notifications selon votre framework.

## 5. Démarrer le Script

Une fois la configuration terminée :

1. Ouvrez le fichier \`server.cfg\` de votre serveur FiveM
2. Ajoutez la ligne suivante pour activer zSleep :

\`\`\`
ensure zSleep
\`\`\`

3. Redémarrez votre serveur pour appliquer les changements

## 6. Vérifications et Tests

Après le démarrage du serveur :

1. Connectez-vous à votre serveur FiveM
2. Testez la commande \`/carry\` (ou celle que vous avez configurée)
3. Vérifiez les animations de sommeil, de réveil et les reconnexions après déconnexion
4. En cas d'erreurs, examinez la console du serveur pour identifier les problèmes

## Support Technique

Si vous rencontrez des difficultés pendant l'installation :

- Consultez notre documentation en ligne
- Rejoignez notre [serveur Discord](https://discord.gg/zproject) pour obtenir de l'aide
- Ouvrez un ticket de support si nécessaire

Notre équipe est disponible pour vous aider avec l'installation et la configuration de zSleep.`,
    },
    {
      title: 'Utilisation',
      content: `Cette section détaille comment utiliser **zSleep** au quotidien sur votre serveur FiveM, tant du point de vue des joueurs que des administrateurs.

## Commandes pour les Joueurs

### Dormir/Se réveiller

Les joueurs peuvent utiliser les commandes suivantes pour interagir avec le système de sommeil :

\`\`\`
/sleep - Se met en position de sommeil
/wakeup - Se réveille de la position de sommeil
\`\`\`

### Porter un joueur

Si la fonction de transport est activée, les joueurs peuvent porter d'autres joueurs endormis :

\`\`\`
/carry - Permet de porter un joueur endormi à proximité
\`\`\`

> Note : La touche configurée (par défaut RCONTROL) peut également être utilisée pour porter un joueur.

## Mécaniques du Sommeil

### Sommeil au sol

Lorsqu'un joueur utilise la commande \`/sleep\` :

1. Le personnage exécute l'animation de sommeil configurée
2. Le joueur reste dans cet état jusqu'à utilisation de \`/wakeup\`
3. Si le joueur se déconnecte, sa position est sauvegardée dans la base de données

### Sommeil dans un véhicule

Les joueurs peuvent également dormir dans un véhicule :

1. Le joueur doit être assis dans un véhicule
2. En utilisant \`/sleep\`, il adopte la position de sommeil spécifique aux véhicules
3. La position dans le véhicule est conservée en cas de déconnexion

## Transport des Joueurs Endormis

Lorsque la fonction de transport est activée :

1. Un joueur peut s'approcher d'un personnage endormi
2. Utiliser la commande \`/carry\` ou la touche configurée
3. Le personnage endormi est alors porté sur l'épaule
4. Le joueur qui porte peut se déplacer normalement (avec une légère réduction de vitesse)
5. Pour déposer le joueur, il suffit d'utiliser à nouveau la commande ou la touche

## Gestion de la Déconnexion

zSleep offre une gestion avancée des déconnexions :

### Déconnexion lors du sommeil

- Si un joueur se déconnecte pendant qu'il dort, sa position est sauvegardée
- À sa reconnexion, il apparaîtra exactement au même endroit, toujours en position de sommeil

### Déconnexion lors du transport

- Si un joueur se déconnecte pendant qu'il est porté, sa position relative est sauvegardée
- À sa reconnexion, il apparaîtra à l'endroit où il a été déposé

### Déconnexion dans un véhicule

- Si un joueur se déconnecte en dormant dans un véhicule, sa place est réservée
- À sa reconnexion, il apparaîtra dans le même véhicule s'il est toujours présent, ou à l'emplacement du véhicule

## Pour les Administrateurs

### Commandes d'administration

Les administrateurs disposent de commandes supplémentaires :

\`\`\`
/forcewakeup [id] - Force un joueur à se réveiller
/sleepstatus - Affiche le statut de sommeil de tous les joueurs
\`\`\`

### Surveillance du système

Pour surveiller le bon fonctionnement de zSleep :

1. Vérifiez régulièrement les logs du serveur
2. Assurez-vous que les tables de la base de données sont correctement mises à jour
3. En cas de problème avec un joueur spécifique, utilisez \`/forcewakeup\` pour réinitialiser son état

## Compatibilité avec d'autres scripts

zSleep est conçu pour s'intégrer harmonieusement avec d'autres ressources populaires :

- **Scripts de santé/faim/soif** : zSleep peut ralentir la diminution de ces attributs pendant le sommeil
- **Scripts d'économie** : Possibilité d'intégration avec des systèmes de fatigue ou de besoin de repos
- **Scripts de métiers** : Compatible avec la plupart des systèmes de métiers

Pour des intégrations personnalisées, consultez notre équipe de support via Discord.`,
    },
    {
      title: 'FAQ',
      content: `## Foire Aux Questions

Cette section répond aux questions fréquemment posées concernant l'installation, la configuration et l'utilisation de **zSleep**. Si vous ne trouvez pas la réponse à votre question, n'hésitez pas à nous contacter sur notre [serveur Discord](https://discord.gg/zproject).

### Questions Générales

#### Q: zSleep est-il compatible avec mon framework?
**R:** zSleep est compatible avec les frameworks ESX et QBCore. Vous pouvez choisir votre framework dans le fichier de configuration.

#### Q: Puis-je utiliser zSleep sur un serveur avec plusieurs personnages par joueur?
**R:** Oui, zSleep est compatible avec les systèmes multicharacter. Vous devez simplement configurer l'événement de déconnexion dans le fichier \`config.lua\`.

#### Q: Comment fonctionne la persistance des positions?
**R:** zSleep sauvegarde la position des joueurs endormis dans la base de données. Lorsqu'un joueur se reconnecte, le script vérifie s'il était endormi et le replace exactement au même endroit.

### Installation et Configuration

#### Q: J'ai des erreurs lors du démarrage du script, que faire?
**R:** Vérifiez les points suivants:
1. Les tables SQL ont-elles été correctement importées?
2. Le framework sélectionné dans le config est-il le bon?
3. oxmysql est-il démarré avant zSleep?
4. Les dépendances sont-elles toutes installées et fonctionnelles?

#### Q: Comment personnaliser les animations de sommeil?
**R:** Vous pouvez modifier les animations dans la section \`Animations\` du fichier \`config.lua\`. Vous devez spécifier le dictionnaire et le nom de l'animation pour chaque action.

#### Q: Est-il possible de désactiver la fonction de transport?
**R:** Oui, vous pouvez désactiver cette fonction en mettant \`isEnabled = false\` dans la section \`Carry\` du fichier de configuration.

### Utilisation

#### Q: Un joueur reste bloqué en position de sommeil, comment le résoudre?
**R:** En tant qu'administrateur, vous pouvez utiliser la commande \`/forcewakeup [id]\` pour forcer un joueur à se réveiller.

#### Q: Les joueurs peuvent-ils être réveillés de force par d'autres joueurs?
**R:** Par défaut, non. Seul le joueur endormi peut décider de se réveiller avec la commande \`/wakeup\` ou un administrateur avec \`/forcewakeup\`.

#### Q: Les joueurs peuvent-ils être attaqués pendant leur sommeil?
**R:** Cela dépend de votre configuration. Par défaut, les personnages endormis sont invincibles (paramètre \`invincible\` dans la section \`Peds\`). Vous pouvez désactiver cette option pour permettre aux joueurs d'être vulnérables pendant leur sommeil.

### Performances

#### Q: zSleep a-t-il un impact sur les performances du serveur?
**R:** zSleep a été optimisé pour avoir un impact minimal sur les performances. Le script utilise des événements natifs et des requêtes SQL optimisées pour garantir une utilisation efficace des ressources.

#### Q: Combien de joueurs endormis le script peut-il gérer?
**R:** zSleep peut gérer autant de joueurs endormis que nécessaire, sans limite particulière. Les performances dépendent principalement de votre serveur et de sa capacité à gérer les requêtes SQL.

### Personnalisation

#### Q: Puis-je ajouter des fonctionnalités personnalisées à zSleep?
**R:** Bien que le script ne soit pas open-source, vous pouvez utiliser les événements exportés pour intégrer zSleep à d'autres scripts. Consultez la section "Exports et événements" de la documentation pour plus d'informations.

#### Q: Comment puis-je changer la langue du script?
**R:** Modifiez la valeur de \`Locale\` dans le fichier de configuration pour changer la langue. Les langues disponibles sont le français (fr) et l'anglais (en) par défaut.

### Intégration avec d'autres scripts

#### Q: zSleep est-il compatible avec les scripts de téléphone?
**R:** Oui, zSleep n'interfère pas avec les scripts de téléphone. Les joueurs peuvent utiliser leur téléphone même en position de sommeil.

#### Q: Puis-je intégrer zSleep avec un système de fatigue?
**R:** Absolument! Vous pouvez utiliser les exports fournis par zSleep pour détecter quand un joueur dort et ajuster ses niveaux de fatigue en conséquence.

### Support et mises à jour

#### Q: Comment puis-je obtenir de l'aide si j'ai des problèmes?
**R:** Rejoignez notre [serveur Discord](https://discord.gg/zproject) et ouvrez un ticket dans le canal approprié. Notre équipe de support vous aidera à résoudre votre problème.

#### Q: Comment suis-je informé des mises à jour?
**R:** Les annonces de mises à jour sont publiées sur notre serveur Discord. Nous recommandons de l'activer les notifications pour rester informé des nouvelles versions et des corrections de bugs.`,
    }
  ],
};

export default zSleepDocumentation;