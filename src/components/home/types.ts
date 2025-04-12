export interface Product {
  name: string;
  description: string;
  header: string;
  developers: string[];
  links: {
    label: string;
    icon: string;
    url: string;
  }[];
}

export interface Review {
  id: number;
  content: string;
  rate: number;
  reviewer_name: string;
  reviewer_avatar: string;
  review_date: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface HomeProps {
  products: Product[];
}

// Animations communes
export const fadeInVariants = {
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

export const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};