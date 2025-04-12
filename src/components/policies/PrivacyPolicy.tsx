import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Policies.scss';

const PrivacyPolicy: React.FC = () => {
  // Faire défiler vers le haut lors du chargement de la page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="policy-container">
      <div className="policy-content">
        <h1>Politique de Confidentialité</h1>
        
        <section>
          <h2>Introduction</h2>
          <p>
            Chez zProject, nous accordons une grande importance à la protection de vos données personnelles. 
            Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations 
            lorsque vous utilisez notre site web et nos services.
          </p>
        </section>
        
        <section>
          <h2>Collecte des Données</h2>
          <p>
            Nous collectons les informations que vous nous fournissez volontairement lors de :
          </p>
          <ul>
            <li>La création d'un compte sur notre plateforme</li>
            <li>L'achat de nos produits</li>
            <li>L'inscription à notre newsletter</li>
            <li>La participation à nos enquêtes ou sondages</li>
            <li>La communication avec notre équipe de support</li>
          </ul>
          <p>
            Ces informations peuvent inclure votre nom, adresse e-mail, adresse IP, et informations de paiement.
          </p>
        </section>
        
        <section>
          <h2>Utilisation des Données</h2>
          <p>
            Nous utilisons vos données personnelles pour :
          </p>
          <ul>
            <li>Fournir, maintenir et améliorer nos services</li>
            <li>Traiter vos transactions et vous envoyer les informations relatives à vos achats</li>
            <li>Vous envoyer des notifications techniques, des mises à jour et des messages de support</li>
            <li>Répondre à vos demandes et vous fournir une assistance</li>
            <li>Améliorer nos produits et services en analysant les modes d'utilisation</li>
          </ul>
        </section>
        
        <section>
          <h2>Protection des Données</h2>
          <p>
            Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles contre 
            tout accès, modification, divulgation ou destruction non autorisés. Cependant, aucune méthode de transmission 
            sur Internet ou de stockage électronique n'est totalement sécurisée, et nous ne pouvons garantir une sécurité absolue.
          </p>
        </section>
        
        <section>
          <h2>Partage des Données</h2>
          <p>
            Nous ne vendons pas vos données personnelles à des tiers. Nous pouvons partager vos informations avec :
          </p>
          <ul>
            <li>Nos prestataires de services qui nous aident à exploiter notre activité</li>
            <li>Les autorités légales si nous y sommes légalement tenus</li>
            <li>Des tiers avec votre consentement explicite</li>
          </ul>
        </section>
        
        <section>
          <h2>Vos Droits</h2>
          <p>
            Vous disposez de certains droits concernant vos données personnelles, notamment :
          </p>
          <ul>
            <li>Le droit d'accéder à vos données et d'en obtenir une copie</li>
            <li>Le droit de rectifier des données inexactes</li>
            <li>Le droit de demander l'effacement de vos données</li>
            <li>Le droit de vous opposer au traitement de vos données</li>
            <li>Le droit à la portabilité de vos données</li>
          </ul>
          <p>
            Pour exercer ces droits, veuillez nous contacter via notre serveur Discord ou à l'adresse email indiquée ci-dessous.
          </p>
        </section>
        
        <section>
          <h2>Cookies</h2>
          <p>
            Notre site utilise des cookies pour améliorer votre expérience. Vous pouvez configurer votre navigateur 
            pour refuser tous les cookies ou vous avertir lorsqu'un cookie est envoyé, mais certaines fonctionnalités 
            de notre site pourraient ne pas fonctionner correctement.
          </p>
        </section>
        
        <section>
          <h2>Modifications de la Politique</h2>
          <p>
            Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Nous vous informerons 
            de tout changement significatif par un avis sur notre site.
          </p>
        </section>
        
        <section>
          <h2>Contact</h2>
          <p>
            Si vous avez des questions concernant cette politique de confidentialité, veuillez nous contacter :
          </p>
          <ul>
            <li>Via notre serveur Discord : <a href="https://discord.gg/zproject" target="_blank" rel="noopener noreferrer">Discord zProject</a></li>
            <li>Par email : contact@zproject.fr</li>
          </ul>
        </section>
        
        <div className="policy-date">
          Dernière mise à jour : 12 avril 2025
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;