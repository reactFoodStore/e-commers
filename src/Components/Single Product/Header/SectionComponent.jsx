import React from 'react';
import StarRatings from 'react-star-ratings';

const SectionComponent = ({product}) => {
    
    return (
        <section className='rating-info-section'>
            <h2>{product.name}</h2>
            <div>
                <StarRatings
                    rating={4.2}
                    starRatedColor="darkorange"
                    numberOfStars={5}
                    name='rating'
                    starDimension="1.1em"
                    starSpacing="1px"
                //changeRating
                />
                <span>(2)</span>
            </div>
            <p className='product-title'>{product.title}.</p>
        </section>
    );
}

export default SectionComponent;
