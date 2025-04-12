import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './ProductCard.scss';
import githubIcon from '../../assets/images/github.webp';
import tebexIcon from '../../assets/images/tebex.png';

interface ProductCardProps {
    product: {
        name: string;
        description: string;
        header: string;
        developers: string[];
        links: {
            label: string;
            icon: string;
            url: string;
        }[];
    };
    index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
    const titleRef = useRef<HTMLDivElement>(null);
    const [titleWidth, setTitleWidth] = useState(0);

    // Mesurer la largeur réelle du titre après le rendu
    useEffect(() => {
        if (titleRef.current) {
            setTitleWidth(titleRef.current.getBoundingClientRect().width);
        }
    }, [product.name]);

    return (
        <motion.div
            className="product"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.1
            }}
        >
            <div className="overlap">
                <div className="text-wrapper" ref={titleRef}>{product.name}</div>
                <div className="rectangle" />
                <p className="description-text">{product.description}</p>
                <div className="product-image">
                    <img id="header" src={product.header} alt={product.name} />
                </div>

                <div
                    className="developers-container"
                    style={{
                        // Positionnement basé sur la mesure réelle du titre + marge
                        left: titleWidth ? `${Math.min(titleWidth + 20, 250)}px` : 'auto',
                        right: titleWidth ? 'auto' : '95px' // Fallback si mesure indisponible
                    }}
                >
                    <div className="developers-overlap">
                        {product.developers.map((developer, devIndex) => (
                            <img
                                key={devIndex}
                                className={`developer-img group-${devIndex + 2}`}
                                src={developer}
                                alt="Developer"
                            />
                        ))}
                    </div>
                </div>

                <div className="links-container">
                    {product.links.map((link, linkIndex) => {
                        // Déterminer quelle icône utiliser
                        let iconSrc;
                        if (link.label.toLowerCase() === 'github' || link.icon.toLowerCase() === 'github') {
                            iconSrc = githubIcon;
                        } else if (link.icon === 'tebex') {
                            iconSrc = tebexIcon;
                        } else {
                            iconSrc = `/src/assets/images/${link.icon}.webp`;
                        }
                        
                        const className = link.label.toLowerCase() === 'github' || link.icon.toLowerCase() === 'github' 
                            ? "github-link" 
                            : linkIndex === 0 ? "overlap-group" 
                            : linkIndex === 1 ? "subtract-wrapper" 
                            : "vector-wrapper";
                        
                        return (
                            <a
                                key={linkIndex}
                                className={className}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={link.label}
                            >
                                <img 
                                    className="icon-img" 
                                    src={iconSrc} 
                                    alt={link.label} 
                                />
                            </a>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;