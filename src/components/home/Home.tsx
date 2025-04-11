import { FC, useMemo, useEffect, useState } from 'react';
import { AnimatePresence, motion, spring, useScroll, useTransform, stagger } from 'framer-motion';
import './Home.scss';
import documentations from '../../documentation/index';
import usability from '../../assets/icons/usability_icon.svg';
import support from '../../assets/icons/support_icon.svg';
import activity from '../../assets/icons/activity_icon.svg';
import ProductCard from '../products/ProductCard';
import ReviewCard from '../reviews/ReviewCard';
import filledStar from '../../assets/icons/etoiles1.png';
import emptyStar from '../../assets/icons/etoiles2.png';

const citations = [
  'Du concept au code, nous donnons vie à vos projets.',
  'Inspirez-nous, nous créons pour vous.',
  'Des solutions innovantes pour des idées audacieuses.',
  'Vos défis, notre innovation.',
  "L'avenir de votre projet commence ici.",
];

interface HomeProps {
  products: {
    name: string;
    description: string;
    header: string;
    developers: string[];
    links: {
      label: string;
      icon: string;
      url: string;
    }[];
  }[];
}

interface Review {
  id: number;
  content: string;
  rate: number;
  reviewer_name: string;
  reviewer_avatar: string;
  review_date: string;
}

const Home: FC<HomeProps> = ({ products }: HomeProps) => {
  const [reviews, setReviews] = useState<Array<Review>>([
    {
      id: 1,
      content: "Une équipe qui écoute bien les clients et qui est vraiment pro. Franchement rien à dire, je conseille !",
      rate: 2,
      reviewer_name: "Josh",
      reviewer_avatar: "https://i.imgur.com/11irE88.png",
      review_date: "19/03/2025",
    },
    {
      id: 2,
      content: "Service de qualité exceptionnelle. Ils ont compris nos besoins dès le premier échange.",
      rate: 2,
      reviewer_name: "Sophie",
      reviewer_avatar: "https://i.imgur.com/11irE88.png", // Remplacez par l'URL d'une autre image
      review_date: "14/02/2025",
    },
    {
      id: 3,
      content: "Travail rapide et efficace. Je recommande vivement leurs services !",
      rate: 4,
      reviewer_name: "Thomas",
      reviewer_avatar: "https://i.imgur.com/11irE88.png", // Remplacez par l'URL d'une autre image
      review_date: "05/01/2025",
    },
    {
      id: 4,
      content: "Très satisfait des résultats. J'apprécie particulièrement la réactivité de l'équipe.",
      rate: 5,
      reviewer_name: "Marie",
      reviewer_avatar: "https://i.imgur.com/11irE88.png",
      review_date: "22/12/2024",
    },
    {
      id: 5,
      content: "Des solutions innovantes et un service client exceptionnel. Je recommande !",
      rate: 5,
      reviewer_name: "David",
      reviewer_avatar: "https://i.imgur.com/11irE88.png",
      review_date: "08/12/2024",
    },
    {
      id: 6,
      content: "Très bon rapport qualité-prix. Je suis pleinement satisfait des services fournis.",
      rate: 4,
      reviewer_name: "Laura",
      reviewer_avatar: "https://i.imgur.com/11irE88.png",
      review_date: "01/12/2024",
    },
    {
      id: 7,
      content: "La qualité du travail est excellente. Je reviendrai pour de futurs projets.",
      rate: 5,
      reviewer_name: "Alex",
      reviewer_avatar: "https://i.imgur.com/11irE88.png",
      review_date: "15/11/2024",
    }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentReviewPage, setCurrentReviewPage] = useState(0);
  const reviewsPerPage = 6;

  const sortedDocs = useMemo(() => {
    if (searchQuery.trim() === '') {
      return documentations;
    }
    return [...documentations].sort((a, b) => {
      const aMatch =
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.description.toLowerCase().includes(searchQuery.toLowerCase());
      const bMatch =
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (aMatch && !bMatch) return -1;
      if (!aMatch && bMatch) return 1;
      return 0;
    });
  }, [searchQuery, documentations]);

  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 500], [0, 100]);
  
  const fadeInVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: "easeOut" 
      } 
    }
  };
  
  const staggerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scrollToNextSection = () => {
    const aboutUsSection = document.getElementById('aboutus');
    if (aboutUsSection) {
      aboutUsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalReviewPages = Math.ceil(reviews.length / reviewsPerPage);

  const displayedReviews = useMemo(() => {
    const startIndex = currentReviewPage * reviewsPerPage;
    return reviews.slice(startIndex, startIndex + reviewsPerPage);
  }, [reviews, currentReviewPage, reviewsPerPage]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="home"
      key="home"
    >
      <motion.div 
        className="zone" 
        id="first"
        style={{ backgroundPositionY: backgroundY }}
      >
        <motion.div 
          id="info"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.h1 
            id="name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: 1.5,
              ease: "easeOut"
            }}
          >
            ZPROJECT
          </motion.h1>
          <motion.p 
            id="slogan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.7 
            }}
          >
            "{citations[1]}"
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="scroll-indicator"
          onClick={scrollToNextSection}
          animate={{ 
            y: [0, -8, 0]
          }}
          transition={{ 
            repeat: Infinity,
            duration: 2,
            ease: [0.4, 0.0, 0.6, 1],
            type: "keyframes"
          }}
        >
          <p>Découvrir</p>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
      
      <motion.div 
        className="zone" 
        id="aboutus"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInVariants}
      >
        <div className="about-content">
          <motion.h1 
            className="title"
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
            }}
          >
            <span className="primary">///</span> ABOUT US
          </motion.h1>
          
          <motion.p 
            className="description"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 0.5, y: 0, transition: { duration: 0.8, delay: 0.2 } }
            }}
          >
            zProject, led by <strong>zSquad</strong>, is a French project run by a team of
            passionate developers offering a wide range of development services.
            Our team specializes in creating <strong>websites</strong>, <strong>Discord bots</strong>, and <strong>FiveM
            elements</strong> (RageUI and React). Additionally, we provide high-quality
            graphic design services tailored to your specific needs. Whether it's
            logo design, UI/UX design, or any other graphic element, we guarantee
            top-tier visuals that enhance your project. For the development side,
            we are committed to providing our users with both free and open-source
            solutions, as well as paid options with encryption. Our primary focus
            is ensuring the <strong>security, optimization, and smooth operation</strong> of our
            scripts, combined with visually captivating designs that leave a
            lasting impression.
          </motion.p>
          
          <motion.div 
            id="titles"
            variants={staggerVariants}
          >
            <motion.div 
              className="part"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
            >
              <div className="titleContainer">
                <h1 className="title">USABILITY</h1>
                <img src={usability} className="icon" alt="Usability icon" />
              </div>
              <p className="content">
                At zProject, we prioritize usability by designing intuitive and
                user-friendly solutions. Our scripts and tools are developed with
                a focus on accessibility, ensuring that even those with minimal
                technical knowledge can implement and manage them effortlessly.
                Whether it's our FiveM scripts, Discord bots, or web solutions, we
                strive to create seamless experiences with well-documented
                features and clear interfaces. Our goal is to simplify complex
                processes while maintaining high performance and flexibility.
              </p>
            </motion.div>
            
            <motion.div 
              className="part"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
              }}
            >
              <div className="titleContainer">
                <h1 className="title">SUPPORT</h1>
                <img src={support} className="icon" alt="Support icon" />
              </div>
              <p className="content">
                We believe that great development goes hand in hand with
                exceptional support. Our team is dedicated to assisting clients at
                every stage, from installation to troubleshooting and
                customization. We offer responsive support through multiple
                channels, including Discord, ensuring quick and efficient
                resolutions to any issues. Whether you're using our free solutions
                or premium services, we are committed to providing reliable
                assistance to keep your projects running smoothly.
              </p>
            </motion.div>
            
            <motion.div 
              className="part"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
              }}
            >
              <div className="titleContainer">
                <h1 className="title">ACTIVITY</h1>
                <img src={activity} className="icon" alt="Activity icon" />
              </div>
              <p className="content">
                The zSquad stands out for its constant activity and innovation.
                Our team regularly releases updates, optimizations, and new
                features to enhance user experience. We actively listen to
                community feedback and implement improvements to stay ahead of
                industry trends. By maintaining a steady development pace and
                engaging with our users, we ensure that our solutions remain
                relevant, secure, and fully optimized for modern needs.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
      
      {products && products.length > 0 && (
        <motion.div 
          className="zone" 
          id="products"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInVariants}
        >
          <motion.h1 
            className="title"
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
            }}
          >
            <span className="primary">///</span> OUR PRODUCTS
          </motion.h1>
          
          <motion.input
            type="text"
            id="research"
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }
            }}
          />
          
          <div id="productsContainer">
            {products
              .filter(product => 
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((product, index) => (
                <ProductCard key={index} product={product} index={index} />
              ))}
          </div>
        </motion.div>
      )}
      
      <motion.div 
        className="zone" 
        id="opinions"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} // Réduire pour déclencher l'animation plus tôt
        variants={fadeInVariants}
      >
        <motion.h1 
          className="title"
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
          }}
        >
          <span className="primary">///</span> YOUR OPINIONS
        </motion.h1>
        
        <motion.div 
          className="reviews-stats"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 } }
          }}
        >
          <div className="reviews-avatars">
            {reviews.slice(0, 3).map((review, index) => (
              <div 
                key={review.id} 
                className="avatar-overlap"
                style={{ zIndex: 10 - index, left: `${index * 25}px` }}
              >
                <img 
                  src={review.reviewer_avatar} 
                  alt={review.reviewer_name} 
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          
          <div className="ratings-display">
            {Array.from({ length: 5 }).map((_, index) => {
              const averageRating = reviews.reduce((acc, rev) => acc + rev.rate, 0) / reviews.length;
              return (
                <img 
                  key={index}
                  src={index < Math.round(averageRating) ? filledStar : emptyStar}
                  alt={`Étoile ${index + 1}`}
                  className="rating-star"
                  loading="lazy"
                />
              );
            })}
          </div>
          
          <p className="reviews-count">Reviews: {reviews.length}</p>
          
          <p className="average-rating">
            Average Rating: {(reviews.reduce((acc, rev) => acc + rev.rate, 0) / reviews.length).toFixed(1)}/5
          </p>
        </motion.div>
        
        <motion.div 
          className="reviews-container"
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: { 
                staggerChildren: 0.1
              }
            }
          }}
        >
          {displayedReviews.map((review, index) => (
            <motion.div
              key={review.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { duration: 0.5, delay: index * 0.1 } 
                }
              }}
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </motion.div>

        {/* Ajoutez ces boutons avant la pagination avec des points */}
        {totalReviewPages > 1 && (
          <motion.div 
            className="pagination-nav"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.4 } }
            }}
          >
            <motion.button 
              className="page-nav prev"
              onClick={() => setCurrentReviewPage(prev => Math.max(0, prev - 1))}
              disabled={currentReviewPage === 0}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
            
            <motion.button 
              className="page-nav next"
              onClick={() => setCurrentReviewPage(prev => Math.min(totalReviewPages - 1, prev + 1))}
              disabled={currentReviewPage === totalReviewPages - 1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </motion.div>
        )}

        {/* Pagination avec des points */}
        {totalReviewPages > 1 && (
          <motion.div 
            className="pagination-dots"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { delay: 0.5 } }
            }}
          >
            {Array.from({ length: totalReviewPages }).map((_, index) => (
              <motion.div
                key={index}
                className={`pagination-dot ${currentReviewPage === index ? 'active' : ''}`}
                onClick={() => setCurrentReviewPage(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Home;