import React from 'react';
import { useState, useEffect } from "react";
import './header.css'
import ImageGallery from "react-image-gallery";
import StarRatings from 'react-star-ratings';
import { MdAddShoppingCart } from "react-icons/md";

const Header = ({ product }) => {


    const [choicePackage, setChoicePackage] = useState(product.choiceItem[0])
    const [quantity, setQuantity] = useState(1)
    const [totalPrice, setTotalPrice] = useState(quantity * choicePackage.price)

    const images = product.pictures.map((img) => ({
        original: img,
        thumbnail: img,

    }));



    useEffect(() => {
        const currPrice = choicePackage.price * 100
        const result = ((quantity * currPrice) / 100).toFixed(2)
        if (result !== totalPrice) {
            setTotalPrice(result);
        }
    }, [choicePackage, quantity])

    return (
        <header className='header'>
            <ImageGallery
                showThumbnails={true}
                slideInterval={4000}
                items={images}
                lazyLoad={true}
                 
            />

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

                <p className='product-title'>{product.title}...</p>
            </section>

            <div className='product-price-section'>


                <section>

                    <p><b>{choicePackage.package}</b> / Price: <b>&pound;{choicePackage.price}</b></p>

                    <div className='package-choice-container'>
                        {product.choiceItem.map((choice, i) =>
                            <div key={i} className='package-choice' onClick={() => setChoicePackage(choice)}>
                                <kbd>{choice.package}</kbd>
                                <span>&pound;{choice.price}</span>
                            </div>
                        )}
                    </div>

                    <fieldset className='quantity-buttons'>
                        <legend>Quantity</legend>
                        <button
                            disabled={quantity > 1 ? false : true}
                            onClick={() => setQuantity(t => t - 1)}
                        >➖</button>

                        <b>{quantity}</b>

                        <button onClick={() => setQuantity(t => t + 1)}>➕</button>
                    </fieldset>

                </section>

                <p className='total-price-message'>Total price: &pound; <b>{totalPrice}</b></p>

                <button className='add-button'><MdAddShoppingCart className='button-icon' /></button>

            </div>

        </header>
    );
}

export default Header;
