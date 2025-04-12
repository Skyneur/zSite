import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { fadeInVariants } from './types';
import ProductCard from '../products/ProductCard';
import { Product } from './types';

interface ProductsSectionProps {
  products: Product[];
}

const ProductsSection: React.FC<ProductsSectionProps> = React.memo(({ products }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);
  
  if (!products || products.length === 0) return null;
  
  return (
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
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.name} product={product} index={index} />
        ))}
      </div>
    </motion.div>
  );
});

ProductsSection.displayName = 'ProductsSection';

export default ProductsSection;