import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInVariants } from './types';
// Renommer le type importé pour éviter le conflit
import { FaqItem as FaqItemType } from './types';
import { faqItems as initialFaqItems } from './data/faqItems';

const FaqSection: React.FC = () => {
  const [faqItems] = useState<FaqItemType[]>(initialFaqItems);
  const [activeFaqItem, setActiveFaqItem] = useState<number | null>(null);
  const [currentFaqPage, setCurrentFaqPage] = useState<number>(0);
  
  const faqItemsPerPage = 4;
  const totalFaqPages = Math.ceil(faqItems.length / faqItemsPerPage);
  
  const displayedFaqItems = useMemo(() => {
    const startIndex = currentFaqPage * faqItemsPerPage;
    return faqItems.slice(startIndex, startIndex + faqItemsPerPage);
  }, [faqItems, currentFaqPage]);
  
  const toggleFaqItem = (id: number) => {
    setActiveFaqItem(activeFaqItem === id ? null : id);
  };
  
  const handlePageChange = (newPage: number) => {
    setActiveFaqItem(null); // Reset active item when changing page
    setCurrentFaqPage(newPage);
  };
  
  return (
    <motion.div 
      className="zone" 
      id="faq"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={fadeInVariants}
    >
      <motion.h1 
        className="title"
        variants={{
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
        }}
      >
        <span className="primary">///</span> FAQ
      </motion.h1>
      
      <AnimatePresence mode="wait">
        <motion.div 
          className="faq-container"
          key={`faq-page-${currentFaqPage}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {displayedFaqItems.map((item) => (
            <FaqItemComponent 
              key={item.id}
              item={item}
              isActive={activeFaqItem === item.id}
              onToggle={() => toggleFaqItem(item.id)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
      
      <FaqPagination 
        currentPage={currentFaqPage}
        totalPages={totalFaqPages}
        onPageChange={handlePageChange}
      />
    </motion.div>
  );
};

interface FaqItemProps {
  item: FaqItemType;
  isActive: boolean;
  onToggle: () => void;
}

// Renommer le composant pour éviter le conflit avec le type
const FaqItemComponent: React.FC<FaqItemProps> = React.memo(({ item, isActive, onToggle }) => (
  <motion.div 
    className="faq-item"
    initial={{ opacity: 0, y: 20 }}
    animate={{ 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, delay: 0.1 }
    }}
  >
    <div 
      className={`faq-question ${isActive ? 'active' : ''}`}
      onClick={onToggle}
    >
      <span>{item.question}</span>
      <svg 
        className="icon" 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M19 9l-7 7-7-7" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className={`faq-answer ${isActive ? 'active' : ''}`}>
      {item.answer}
    </div>
  </motion.div>
));

interface FaqPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const FaqPagination: React.FC<FaqPaginationProps> = React.memo(({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  
  return (
    <>
      <motion.div 
        className="faq-navigation"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { delay: 0.4 } }
        }}
      >
        <motion.button 
          className="page-nav prev"
          onClick={() => onPageChange(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
        
        <motion.button 
          className="page-nav next"
          onClick={() => onPageChange(Math.min(totalPages - 1, currentPage + 1))}
          disabled={currentPage === totalPages - 1}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      </motion.div>
      
      <motion.div 
        className="faq-pagination"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { delay: 0.5 } }
        }}
      >
        {Array.from({ length: totalPages }).map((_, index) => (
          <motion.div
            key={index}
            className={`faq-dot ${currentPage === index ? 'active' : ''}`}
            onClick={() => onPageChange(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </motion.div>
    </>
  );
});

FaqItemComponent.displayName = 'FaqItemComponent';
FaqPagination.displayName = 'FaqPagination';

export default FaqSection;