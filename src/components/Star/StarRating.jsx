import React, { useState } from "react";
import { MdOutlineStarPurple500 } from "react-icons/md";

const StarRating = ({ onRatingChange }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <MdOutlineStarPurple500
            key={index}
            onClick={() => {
              setRating(starValue);
              onRatingChange(starValue);
            }}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
            className={`text-4xl cursor-pointer ${hover >= starValue || rating >= starValue ? "text-yellow-500" : "text-gray-400"}`}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
