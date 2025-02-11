import React from 'react';
import '@/Styles/singleProduct.css'
import StarRatings from 'react-star-ratings';
import { useState } from 'react';
import { Link } from "react-router-dom";

const Reviews = ({ product, panelRefs }) => {
  let flag = false
  const [currentRating, setCurrentRating] = useState(3)//да се промени когато се вземат данните от firebase
  const [userName, setUserName] = useState('')
  const [comment, setComment] = useState('')

  const addNewRating = (newRating) => {
    flag = true
    setCurrentRating(newRating)
  }

  const addReview = (e) => {
    e.preventDefault()
    if (flag) {
      console.log(currentRating);

      //логика за запазване на рейтинг
      setComment('')
      setUserName('')
    } else {
      alert("not choice rating")
      return;
    }
  }



  return (
    <div ref={(el) => (panelRefs.current[3] = el)} className='container-review'>
      <h4>Choose your star rating and leave your username and comment.</h4>
      <StarRatings
        changeRating={addNewRating}
        rating={currentRating}
        starRatedColor="darkorange"
        numberOfStars={5}
        name='rating'
        starDimension="1.5em"
        starSpacing="2px"

      />
      <form action="#" onSubmit={addReview} className='review-form'>
        <label htmlFor="name">Username:</label>
        <input
          type="text"
          placeholder='username'
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required />

        <br /><label htmlFor="comment">Comment:</label>
        <textarea
          name="comment" id="#"
          rows={3} placeholder='Enter comment for this product'
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required></textarea>

        <div>
          <button>Add Review</button>
          <Link>View all review for this product...</Link>
        </div>

      </form>

    </div>
  );
}

export default Reviews;
