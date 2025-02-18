import React from 'react';
import '@/Styles/singleProduct.css'
import StarRatings from 'react-star-ratings';
import { useState } from 'react';
import { notification } from 'antd';
import { saveProduct } from '@/Hooks/firebase';
import Form from './Form';
import ProductReviews from './ProductReviews';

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
      openNotificationWithIcon('error', 'You have already left a review for this product', 2.5);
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
    await loadRating(product.name);
    setComment('');
    setUserName('');
    setUserRating(averralRating);
    setFlag(true);
    openNotificationWithIcon('success', 'Review added successfully', 1.5);
  };


  return (
    <>
      {contextHolder}
      <h3>Rate and review this product.</h3>
      <div ref={(el) => (panelRefs.current[3] = el)} className='container-review'>

        <section>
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
            reviews={reviews}
          />
        </section>

        {reviews.length ?
          (<div className='small-review'>
            <ProductReviews dataInfo={reviews} />
          </div>) : null}

      </div>
    </>

  );
}

export default Reviews;
