import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Policies.scss';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goToHome = () => {
    // Dans l'App.tsx, vous utilisez setCurrentPage pour changer de page
    // Cette fonction permet de rediriger vers la page d'accueil
    window.location.href = '/';
  };

  return (
    <div className="policy-container">
      <div className="policy-content">
        <div className="policy-header">
          <h1>Politique de Confidentialité</h1>
          <motion.div 
            className="back-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToHome}
          >
            <a href="#" onClick={(e) => { e.preventDefault(); goToHome(); }}>
              Retour à l'accueil
            </a>
          </motion.div>
        </div>

        <section>
          <h2>Introduction</h2>
          <p>
            Chez zProject, nous attachons une importance particulière au respect
            de votre vie privée. En tant que studio de développement
            indépendant, nous veillons à ne collecter que les données
            strictement nécessaires à l'amélioration de nos services et à la
            bonne communication avec notre communauté.
          </p>
        </section>

        <section>
          <h2>Données collectées</h2>
          <p>
            Nous ne collectons aucune donnée à votre insu. Les seules
            informations recueillies sont celles que vous choisissez de nous
            fournir, notamment lorsque vous interagissez avec nos services. Cela
            inclut :
          </p>
          <ul>
            <li>Votre nom ou pseudonyme</li>
            <li>Votre identifiant Discord</li>
            <li>Votre adresse e-mail (le cas échéant)</li>
            <li>Vos avis, suggestions ou retours</li>
          </ul>
          <p>
            Nous ne plaçons aucun cookie sur votre appareil et ne procédons à
            aucun suivi publicitaire ou comportemental.
          </p>
        </section>

        <section>
          <h2>Utilisation des données</h2>
          <p>
            Les informations collectées sont utilisées exclusivement dans le
            cadre de l’amélioration de nos produits et services, ainsi que pour
            assurer un suivi efficace de vos retours. Nous les utilisons
            notamment pour :
          </p>
          <ul>
            <li>Améliorer nos ressources et notre expérience utilisateur</li>
            <li>Assurer une communication claire et personnalisée avec vous</li>
            <li>
              Prendre en compte vos remarques dans notre développement continu
            </li>
          </ul>
        </section>

        <section>
          <h2>Confidentialité et sécurité</h2>
          <p>
            Aucune de vos données personnelles n’est partagée, vendue ou
            transmise à des tiers. Elles ne sont accessibles qu’à notre équipe,
            dans le seul but de vous offrir un service de qualité. Nous nous
            engageons à préserver leur confidentialité.
          </p>
        </section>

        <section>
          <h2>Absence de cookies</h2>
          <p>
            Notre site n’utilise aucun cookie. Vous pouvez naviguer librement
            sans collecte de données automatiques ni pistage.
          </p>
        </section>

        <section>
          <h2>Modification ou suppression de vos données</h2>
          <p>
            Si vous souhaitez accéder aux informations que nous détenons à votre
            sujet, les modifier ou demander leur suppression, vous pouvez nous
            contacter à tout moment. Nous traiterons votre demande dans les plus
            brefs délais.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Pour toute question relative à notre politique de confidentialité,
            vous pouvez nous contacter :
          </p>
          <ul>
            <li>
              Via notre serveur Discord :{' '}
              <a
                href="https://discord.gg/zproject"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discord zProject
              </a>
            </li>
            <li>Par email : contact@zsquad.fr</li>
          </ul>
        </section>

        <div className="policy-date">Dernière mise à jour : 12 avril 2025</div>
        
        <motion.div 
          className="back-button bottom"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={goToHome}
        >
          <a href="#" onClick={(e) => { e.preventDefault(); goToHome(); }}>
            Retour à l'accueil
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
