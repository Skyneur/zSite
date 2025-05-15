import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Home.scss';

import { HomeProps } from './types';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProductsSection from './ProductsSection';
import ReviewsSection from './ReviewsSection';
import FaqSection from './FaqSection';
import Footer from '../footer/Footer';

interface User {
  ip: string;
  visitCount: number;
  lastVisit: string;
}

const Home: React.FC<HomeProps> = ({ products }) => {
  const [users, setUsers] = useState<Array<User>>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Utilisation d'un protocole relatif qui s'adapte automatiquement à HTTP ou HTTPS
        const apiUrl = window.location.protocol === 'https:' 
          ? 'https://212.227.80.123:8080/api/views' 
          : 'http://212.227.80.123:8080/api/views';
          
        const response = await fetch(apiUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        setUsers(data.users);
      } catch (error) {
        console.error("Erreur lors de la récupération des utilisateurs:", error);
      }
    };
    fetchUsers();
  }, []);

  const scrollToNextSection = useCallback(() => {
    const aboutUsSection = document.getElementById('aboutus');
    if (aboutUsSection) {
      aboutUsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="home"
      key="home"
    >
      <HeroSection scrollToNextSection={scrollToNextSection} />
      <AboutSection />
      {products && products.length > 0 && (
        <ProductsSection products={products} />
      )}
      <ReviewsSection />
      <FaqSection />
      <Footer />
    </motion.div>
  );
};

export default Home;
