import React from 'react';
import '@/Styles/singleProduct.css'
import StarRatings from 'react-star-ratings';
import { useEffect, useState } from 'react';
import { notification } from 'antd';
import { saveProduct } from '@/Hooks/firebase';
import Form from './Form';

const Reviews = ({ product, panelRefs, currentRating, allRatings, reviews, loadRating }) => {
  const [api, contextHolder] = notification.useNotification();
  const [flag, setFlag] = useState(false)
  const [userName, setUserName] = useState('')
  const [comment, setComment] = useState('')
  const [userRating, setUserRating] = useState(currentRating)

  const addNewRating = (newRating) => {
    setUserRating(newRating)
  }

  const openNotificationWithIcon = (type, message, duration) => {
    api[type]({
      message: 'ZOO STORE',
      description: message,
      duration: duration
    });
  };

  const ratingChanged = async (e) => {
    e.preventDefault();
    const currentDate = new Date();
    const formattedDate = currentDate.toLocaleDateString('en-GB');

    if (userRating === 0) {
      openNotificationWithIcon('warning', 'Please choose a star rating', 2);
      return;
    }

    if (flag) {
      openNotificationWithIcon('error', 'You have already left a review for this product', 2, 5);
      setComment('');
      setUserName('');
      setUserRating(currentRating);
      return;
    }

    const updatedRating = [...allRatings, userRating];
    const averralRating = parseFloat(((updatedRating.reduce(
      (total, current) => total + current, 0
    )) / updatedRating.length).toFixed(1));

    const userReview = {
      'name': userName,
      'comment': comment,
      'date': formattedDate,
      'rating': userRating
    };
    const updatedReviews = [...reviews, userReview];
    await saveProduct(product.name, updatedRating, updatedReviews, averralRating);
    setComment('');
    setUserName('');
    setUserRating(averralRating);
    await loadRating(product.name);
    setFlag(true);
    openNotificationWithIcon('success', 'Review added successfully', 1.5);
  };


  return (
    <div ref={(el) => (panelRefs.current[3] = el)} className='container-review'>
      {contextHolder}
      <h3>Rate and review this product.</h3>
      <StarRatings
        changeRating={addNewRating}
        rating={userRating}
        starRatedColor="darkorange"
        numberOfStars={5}
        name='rating'
        starDimension="1.5em"
        starSpacing="2px"
      />

      <Form
        userName={userName}
        setUserName={setUserName}
        comment={comment}
        setComment={setComment}
        ratingChanged={ratingChanged}
      />

      <div className=''></div>

    </div>
  );
}

export default Reviews;
