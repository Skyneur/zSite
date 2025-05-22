import React from 'react';
import { motion } from 'framer-motion';
import { Review } from '../home/types';
import './ReviewCard.scss';
import filledStar from '../../assets/icons/etoiles1.png';
import emptyStar from '../../assets/icons/etoiles2.png';
import user from '../../assets/icons/zUser.png';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <motion.div
      className="review-card"
      whileHover={{
        scale: 1.03,
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)',
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="review-header">
        <div className="reviewer-info">
          <div className="avatar-container">
            <img
              src={
                review.reviewer_avatar && review.reviewer_avatar.length > 1
                  ? review.reviewer_avatar
                  : user
              }
              alt={review.reviewer_name}
              className="reviewer-avatar"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = user;
              }}
            />
          </div>
          <div className="name-date">
            <h3 className="reviewer-name">{review.reviewer_name}</h3>
            <span className="review-date">{review.review_date}</span>
          </div>
        </div>
        <div className="rating">
          {Array.from({ length: 5 }).map((_, index) => (
            <img
              key={index}
              src={index < review.rate ? filledStar : emptyStar}
              alt={`Star ${index + 1}`}
              className="star"
              loading="lazy"
            />
          ))}
        </div>
      </div>
      <div className="review-content">
        <p>{review.content}</p>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
