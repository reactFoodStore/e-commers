import React, { useState, useEffect, useContext } from 'react';
import DataContext from '../../context/DataContext';
import { useParams, Link } from "react-router-dom";
import '@/Styles/singleBrandPage.css';
import StarRatings from 'react-star-ratings';
import useLoadData from '@/Hooks/LoadData';
import Description from './Description';

const SingleBrandPage = () => {
    const { allDogProducts, choiceToView, allCatProducts } = useContext(DataContext);
    const { allProductRating, loadRating } = useLoadData();
    const [currentBrand, setCurrentBrand] = useState('')
    const { brand } = useParams();
    const [productBrand, setProductBrand] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!brand || !choiceToView) return;
        setCurrentBrand(brand)
        setIsLoading(true);
        setProductBrand(null);

        const foundBrand = choiceToView === 'dog'
            ? allDogProducts.find(product => product.name === brand)
            : allCatProducts.find(product => product.name === brand);

        setProductBrand(foundBrand);

        if (foundBrand) {
            loadRating(foundBrand.name);
        }

        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, [choiceToView, brand]);

    if (!productBrand) {
        return (
            <div className="loading-container">
                <p>⚠ Product not found!</p>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="loading-container">
                <p>Loading products...</p>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <main className='page-single-brand'>

            <Description choiceToView={choiceToView} currentBrand={currentBrand} />

            <section className='brand-page-container'>
                {productBrand.types.map((product) => {
                    const currentRating = allProductRating.find((item) => item[0] === product.name)?.[1]?.Averral || 0;
                    return (
                        <Link to={`/${productBrand.name}/${product.id}`} key={product.id} className='product-short-description'>
                            <img src={product.img} alt="product-img" loading="lazy" />
                            <section>
                                <p>{product.name}</p>
                                <StarRatings
                                    rating={currentRating}
                                    starRatedColor="darkorange"
                                    numberOfStars={5}
                                    name='rating'
                                    starDimension="0.8em"
                                    starSpacing="0.01px"
                                />
                                <kbd>Price: &pound;<b>{product.choiceItem[0].price}</b> </kbd>
                                {product.inStock ? (
                                    <span className='in-stock'>In Stock ✔</span>
                                ) : (
                                    <span className='oth-of-order'>Out of stock ✖</span>
                                )}
                            </section>
                        </Link>
                    );
                })}

            </section>

            {choiceToView === "cat" ?
                <img src="https://i.ibb.co/hJCkqzQT/feed-me.gif" alt="hungry" className='cat-gif' loading='lazy' />
                : <img src="https://i.ibb.co/60ZfK38h/dog.gif" alt="hungry" className='cat-gif' loading='lazy' />
            }
           
        </main>
    );
};

export default SingleBrandPage;
