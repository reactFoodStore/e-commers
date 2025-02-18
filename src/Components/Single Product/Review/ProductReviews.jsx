import '@/Styles/productReview.css'
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import StarRatings from 'react-star-ratings';

const ProductReviews = ({ dataInfo }) => {
    const location = useLocation();
    const [review, setReview] = useState([])
    const navigate = useNavigate();

    useEffect(() => {
        const current = location.state?.productData || dataInfo;
        setReview([...current].reverse())
    }, [])

    console.log(review);

    return (
        <div className='review-container'>
            <h3>Reviews</h3>
            {review.length ?
                (
                    review.map((item, i) =>
                        <main key={i} className='section-single-review'>
                            <span>{item.date}</span><hr className='vertical-line' />
                            <span>{item.name}</span>

                            <br /><StarRatings
                                rating={item.rating}
                                starRatedColor="darkorange"
                                numberOfStars={5}
                                name='rating'
                                starDimension="0.7em"
                                starSpacing="0.3px"
                            />
                            <p>{item.comment}</p>
                        </main>
                    )
                )
                :
                (
                    <>
                        <p>No reviews for this product</p>
                        <button onClick={()=>navigate(-1)} className='return-button'>Return to product page</button>
                    </>
                )
            }
        </div>
    );
}

export default ProductReviews;
