import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Review, fadeInVariants } from './types';
import ReviewCard from '../reviews/ReviewCard';
import filledStar from '../../assets/icons/etoiles1.png';
import emptyStar from '../../assets/icons/etoiles2.png';
import user from '../../assets/icons/zUser.png';

const PaginationControls: React.FC<{
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
}> = React.memo(({ currentPage, totalPages, setCurrentPage }) => {
  if (totalPages <= 1) return null;

  return (
    <>
      <motion.div
        className="pagination-nav"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { delay: 0.4 } },
        }}
      >
        <motion.button
          className="page-nav prev"
          onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path
              d="M12 4l-6 6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>

        <motion.button
          className="page-nav next"
          onClick={() =>
            setCurrentPage(Math.min(totalPages - 1, currentPage + 1))
          }
          disabled={currentPage === totalPages - 1}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path
              d="M8 4l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </motion.div>

      <motion.div
        className="pagination-dots"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { delay: 0.5 } },
        }}
      >
        {Array.from({ length: totalPages }).map((_, index) => (
          <motion.div
            key={index}
            className={`pagination-dot ${
              currentPage === index ? 'active' : ''
            }`}
            onClick={() => setCurrentPage(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </motion.div>
    </>
  );
});

const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Array<Review>>([]);
  const [currentReviewPage, setCurrentReviewPage] = useState(0);
  const [shownReviews, setShownReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reviewsPerPage = 6;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        console.log('Tentative de récupération des avis...');
        setIsLoading(true);
        
        // Utilisation d'un protocole relatif qui s'adapte automatiquement à HTTP ou HTTPS
        const apiUrl = window.location.protocol === 'https:' 
          ? 'https://212.227.80.123:8080/api/reviews' 
          : 'http://212.227.80.123:8080/api/reviews';
        
        const response = await fetch(apiUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log('Statut de la réponse:', response.status);

        if (!response.ok) {
          throw new Error(
            `Erreur lors de la récupération des avis (${response.status})`
          );
        }

        const data = await response.json();
        console.log('Données récupérées:', data);
        setReviews(data);
        setError(null);
      } catch (err) {
        console.error('Erreur détaillée:', err);
        setError(
          'Impossible de charger les avis. Veuillez réessayer plus tard.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const totalReviewPages = Math.ceil(reviews.length / reviewsPerPage);
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, rev) => acc + rev.rate, 0) / reviews.length
      : 0;

  useEffect(() => {
    const startIndex = currentReviewPage * reviewsPerPage;
    const newReviews = reviews.slice(startIndex, startIndex + reviewsPerPage);
    setShownReviews(newReviews);
  }, [currentReviewPage, reviews]);

  return (
    <motion.div
      className="zone"
      id="opinions"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={fadeInVariants}
    >
      <motion.h1
        className="title"
        variants={{
          hidden: { opacity: 0, x: -50 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
        }}
      >
        <span className="primary">///</span> YOUR OPINIONS
      </motion.h1>

      {isLoading ? (
        <div className="loading-spinner">Chargement des avis...</div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : reviews.length === 0 ? (
        <div className="no-reviews">Aucun avis pour le moment</div>
      ) : (
        <>
          <ReviewStats reviews={reviews} averageRating={averageRating} />

          <AnimatePresence mode="wait">
            <motion.div
              className="reviews-container"
              key={`reviews-page-${currentReviewPage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {shownReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.4,
                      delay: index * 0.08,
                    },
                  }}
                >
                  <ReviewCard review={review} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {reviews.length > reviewsPerPage && (
            <PaginationControls
              currentPage={currentReviewPage}
              totalPages={totalReviewPages}
              setCurrentPage={setCurrentReviewPage}
            />
          )}
        </>
      )}
    </motion.div>
  );
};

interface ReviewStatsProps {
  reviews: Review[];
  averageRating: number;
}

const ReviewStats: React.FC<ReviewStatsProps> = React.memo(
  ({ reviews, averageRating }) => (
    <motion.div
      className="reviews-stats"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, delay: 0.3 },
        },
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
              src={
                review.reviewer_avatar && review.reviewer_avatar.length > 1
                  ? review.reviewer_avatar
                  : user
              }
              alt={review.reviewer_name}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <div className="ratings-display">
        {Array.from({ length: 5 }).map((_, index) => (
          <img
            key={index}
            src={index < Math.round(averageRating) ? filledStar : emptyStar}
            alt={`Étoile ${index + 1}`}
            className="rating-star"
            loading="lazy"
          />
        ))}
      </div>

      <p className="reviews-count">Reviews: {reviews.length}</p>

      <p className="average-rating">
        Average Rating: {averageRating.toFixed(1)}/5
      </p>
    </motion.div>
  )
);

PaginationControls.displayName = 'PaginationControls';
ReviewStats.displayName = 'ReviewStats';

export default ReviewsSection;
