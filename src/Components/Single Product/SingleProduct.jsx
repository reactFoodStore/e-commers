import React from 'react';
import { useParams } from "react-router-dom"
import { useContext } from "react";
import DataContext from '@/context/DataContext';
import ProductsBrand from '../Home Components/productsBrand';
import '@/Styles/singleProduct.css'
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallery from "react-image-gallery";
import StarRatings from 'react-star-ratings';

const SingleProduct = () => {

    const { id } = useParams();
    const { brand } = useParams();
    const { products } = useContext(DataContext);
    const productBrand = products.find(product => product.name == brand)
    const product = (productBrand.types).find(t => t.id == id)
    console.log(product);

    const images = product.pictures.map((img) => ({
        original: img,
        thumbnail: img,

    }));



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
                    <h4>Price: &pound;</h4>
                  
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
