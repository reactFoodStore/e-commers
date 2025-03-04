import React, { useState, useEffect, useContext } from 'react';
import DataContext from '../../context/DataContext';
import { useParams } from "react-router-dom";
//import DogProducts from "@/Products/DogProduct";
import { Link } from "react-router-dom";
import '@/Styles/singleBrandPage.css';
import StarRatings from 'react-star-ratings';
import useLoadData from '@/Hooks/LoadData';

const SingleBrandPage = () => {
    const {allDogProducts, choiceToView} = useContext(DataContext)
    const { allProductRating, loadRating } = useLoadData();
    const { brand } = useParams();
    const dogProductBrand = allDogProducts.find(product => product.name == brand);
    const dogModels = dogProductBrand.types;
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        setIsLoading(true); 

        loadRating(dogProductBrand.name);

        const timer = setTimeout(() => setIsLoading(false), 500);

        return () => clearTimeout(timer); 
    }, [brand]); 

    if (isLoading) {
        return <div className="loading-container">
            <p>Loading products...</p>
            <div className="spinner"></div>
        </div>;
    }

    return (
        <main className='brand-page-container'>
            {dogModels.map((product, i) => {
                let currentRating = 0;
                const currentName = allProductRating.filter((item) => item[0] === product.name);
                if (currentName.length) { currentRating = currentName[0][1].Averral; }

                return (
                    <Link to={`/${dogProductBrand.name}/${product.id}`} key={i} className='product-short-description'>
                        <img src={product.img} alt="product-img"  loading="lazy" />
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
                            {product.inStock ?
                                <span className='in-stock'>In Stock ✔</span> :
                                <span className='oth-of-order'>Out of stock ✖</span>}
                        </section>
                    </Link>
                );
            })}
        </main>
    );
}

export default SingleBrandPage;

