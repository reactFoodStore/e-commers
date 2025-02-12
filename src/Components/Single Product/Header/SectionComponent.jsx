import React from 'react';
import StarRatings from 'react-star-ratings';

const SectionComponent = ({ product, currentRating, allRatings }) => {

    return (
        <section className='rating-info-section'>
            <h2>{product.name}</h2>
            <div>
                <StarRatings
                    rating={currentRating}
                    starRatedColor="darkorange"
                    numberOfStars={5}
                    name='rating'
                    starDimension="1.1em"
                    starSpacing="1px"
                />
                <span>({allRatings.length ? allRatings.length : "be the first to rate this product."})</span>
            </div>
            <p className='product-title'>{product.title}.</p>
        </section>
    );
}

export default SectionComponent;
