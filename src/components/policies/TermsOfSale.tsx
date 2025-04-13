import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Policies.scss';

const TermsOfSale: React.FC = () => {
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
          <h1>Conditions de Vente</h1>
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

        <section className="policy-intro">
          <p>
            Bienvenue sur la plateforme de zProject. En effectuant un achat,
            vous acceptez les conditions suivantes :
          </p>
        </section>

        <section>
          <h2>Support Client</h2>
          <p>
            Notre équipe est disponible pour vous aider via notre serveur
            Discord. N'hésitez pas à nous contacter pour toute question ou
            assistance.
          </p>
        </section>

        <section>
          <h2>Signalement de Bugs</h2>
          <p>
            Si vous rencontrez un quelconque bug ou problème avec nos scripts ou
            mappings, il est impératif de le signaler à notre équipe. Cela nous
            aide à améliorer continuellement nos produits.
          </p>
        </section>

        <section>
          <h2>Compatibilité</h2>
          <p>
            Tous les scripts et mappings que nous proposons sont conçus
            exclusivement pour FiveM. Assurez-vous que vous utilisez la
            plateforme appropriée avant d'effectuer votre achat.
          </p>
        </section>

        <section>
          <h2>Utilisation de la Clé Patreon</h2>
          <p>
            Les scripts et mappings que vous achetez fonctionneront sur votre
            base uniquement si la clé Patreon associée est reliée à un compte
            qui possède l'asset. Veuillez vérifier que votre compte est
            correctement configuré pour éviter tout problème.
          </p>
        </section>

        <section>
          <h2>Achat Non Remboursable</h2>
          <p>
            Tous les achats effectués sur notre plateforme sont définitifs et
            non remboursables. Veuillez vous assurer que vous souhaitez vraiment
            acquérir un produit avant de finaliser votre achat.
          </p>
        </section>

        <section>
          <h2>Mises à Jour et Support</h2>
          <p>
            Nous nous réservons le droit d'apporter des modifications, des mises
            à jour ou des améliorations aux produits sans préavis. Les
            utilisateurs ayant acheté nos produits bénéficieront d'un accès aux
            mises à jour pertinentes.
          </p>
        </section>

        <section>
          <h2>Propriété Intellectuelle</h2>
          <p>
            Tous les scripts, mappings et éléments graphiques demeurent la
            propriété de zProject. Leur revente, distribution ou modification
            sans autorisation explicite est strictement interdite.
          </p>
        </section>

        <section className="policy-conclusion">
          <p>
            En procédant à votre achat, vous reconnaissez avoir lu et compris
            ces conditions. Merci de faire confiance à zProject pour vos besoins
            de développement et de création !
          </p>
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

export default TermsOfSale;
