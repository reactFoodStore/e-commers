import React from 'react';
import { useParams } from "react-router-dom"
import { useContext, useState, useEffect } from "react";
import DataContext from '@/context/DataContext';
import '@/Styles/singleProduct.css'
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallery from "react-image-gallery";
import StarRatings from 'react-star-ratings';
import { MdAddShoppingCart } from "react-icons/md";

const SingleProduct = () => {

    const { id } = useParams();
    const { brand } = useParams();
    const { products } = useContext(DataContext);
    const productBrand = products.find(product => product.name == brand)
    const product = (productBrand.types).find(t => t.id == id)
    const [choicePackage, setChoicePackage] = useState(product.choiceItem[0])
    const [quantity, setQuantity] = useState(5)
    const [totalPrice, setTotalPrice] = useState(quantity * choicePackage.price)
    console.log(product);

    const images = product.pictures.map((img) => ({
        original: img,
        thumbnail: img,

    }));

    const handleChoicePackage = (item) => {
        setChoicePackage(item)
    }

    useEffect(() => {
        const currPrice = choicePackage.price * 100
        const result = (quantity * currPrice) / 100
        setTotalPrice(result)
    }, [choicePackage, quantity])

    return (
        <main className='single-product-content'>

            <header className='header'>

                <ImageGallery items={images} />

                <section className='rating-info-section'>
                    <h2>{product.name}</h2>
                    <div>
                        <StarRatings
                            rating={4.2}
                            starRatedColor="darkorange"
                            numberOfStars={5}
                            name='rating'
                            starDimension="1.3em"
                            starSpacing="2px"
                        //changeRating
                        />
                        <span>(2)</span>
                    </div>

                    <p className='product-title'>{product.title}...</p>
                </section>

                <div className='product-price-section'>

                    <section>
                        <p>Package: <b>{choicePackage.package}</b> / Price: <b>&pound;{choicePackage.price}</b></p>

                        <div className='package-choice-container'>
                            {product.choiceItem.map((choice, i) =>
                                <div key={i} className='package-choice' onClick={() => handleChoicePackage(choice)}>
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
                    <p>Total price: &pound; <b>{totalPrice}</b></p>
                    <button><MdAddShoppingCart className='button-icon' /></button>



                </div>

            </header>

            <main className='main'>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quibusdam blanditiis a neque,
                    non sequi dicta illum iure perferendis incidunt
                    deleniti optio? Corrupti eligendi rem in ea impedit facilis,
                    repudiandae ipsum.
                </p>

            </main>

            <footer className='footer'>

            </footer>

        </main>
    );
}

export default SingleProduct;
