import React from 'react';
import './ReviewCard.scss';
import filledStar from '../../assets/icons/etoiles1.png';
import emptyStar from '../../assets/icons/etoiles2.png';

interface Review {
  id: number;
  content: string;
  rate: number;
  reviewer_name: string;
  reviewer_avatar: string;
  review_date: string;
}

const ReviewCard: React.FC<{ review: Review }> = ({ review }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <img src={review.reviewer_avatar} alt={review.reviewer_name} className="avatar" />
        <div className="review-info">
          <h3 className="reviewer-name">{review.reviewer_name}</h3>
          <p className="review-date">{review.review_date}</p>
        </div>
        <div className="review-rating">
          {Array.from({ length: 5 }).map((_, index) => (
            <img
              key={index}
              src={index < review.rate ? filledStar : emptyStar}
              alt={index < review.rate ? "Étoile remplie" : "Étoile vide"}
              className="star"
            />
          ))}
        </div>
      </div>
      <p className="review-content">"{review.content}"</p>
    </div>
  );
};

export default ReviewCard;