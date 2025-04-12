import { FaqItem } from '../types';

export const faqItems: FaqItem[] = [
  {
    id: 1,
    question: "Comment installer vos ressources FiveM ?",
    answer: "Pour installer nos ressources, il vous suffit de télécharger le fichier ZIP, d'extraire son contenu dans le dossier resources de votre serveur, puis d'ajouter la ligne 'ensure nomdelaressource' dans votre fichier server.cfg. Pour plus de détails, consultez notre documentation complète."
  },
  {
    id: 2,
    question: "Vos ressources sont-elles compatibles avec ESX/QBCore ?",
    answer: "Oui, la plupart de nos ressources sont compatibles avec les frameworks ESX et QBCore. Chaque produit indique clairement les compatibilités dans sa description. Nous proposons également des versions spécifiques adaptées à chaque framework lorsque nécessaire."
  },
  {
    id: 3,
    question: "Comment obtenir de l'aide en cas de problème technique ?",
    answer: "Si vous rencontrez des problèmes techniques, vous pouvez nous contacter via notre serveur Discord de support ou en ouvrant un ticket sur notre site web. Notre équipe est disponible pour vous aider avec l'installation, la configuration et l'utilisation de nos ressources."
  },
  {
    id: 4,
    question: "Proposez-vous des services de développement personnalisé ?",
    answer: "Oui, nous proposons des services de développement sur mesure pour créer des ressources FiveM personnalisées selon vos besoins spécifiques. Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé."
  },
  {
    id: 5,
    question: "Comment mettre à jour vos ressources ?",
    answer: "Pour mettre à jour nos ressources, téléchargez la dernière version depuis votre espace client, sauvegardez votre configuration actuelle, remplacez les fichiers de la ressource, puis restaurez votre configuration. Consultez notre guide de mise à jour pour des instructions détaillées."
  },
  {
    id: 6,
    question: "Vos ressources impactent-elles les performances du serveur ?",
    answer: "Toutes nos ressources sont optimisées pour avoir un impact minimal sur les performances de votre serveur. Nous effectuons des tests rigoureux pour garantir qu'elles fonctionnent efficacement même sur des serveurs avec de nombreux joueurs connectés."
  },
  {
    id: 7,
    question: "Offrez-vous un support après-vente ?",
    answer: "Oui, nous offrons un support après-vente complet pour tous nos produits. Notre équipe est disponible pour répondre à vos questions et résoudre les problèmes que vous pourriez rencontrer avec nos ressources."
  },
  {
    id: 8,
    question: "Peut-on personnaliser l'apparence de vos interfaces ?",
    answer: "Absolument ! Toutes nos interfaces sont hautement personnalisables via des fichiers de configuration et des feuilles de style CSS. Vous pouvez modifier les couleurs, les polices, les images et d'autres éléments visuels pour les adapter à l'identité visuelle de votre serveur."
  }
];