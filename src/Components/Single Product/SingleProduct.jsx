//при линк трябва да се изпозлва choiceToView за да знае от къде да търси brand

import { useParams } from "react-router-dom";
import "@/Styles/singleProduct.css";
import Header from "./Header/Header";
import Main from "./Main/Main";
import useLoadData from '@/Hooks/LoadData';
import { useEffect, useContext, useState } from "react";
import DataContext from "@/context/DataContext";
import Footer from '@/Pages/Home/Footer'
import RestProducts from "./Main/RestProducts";

const SingleProduct = () => {
    const { allDogProducts, allCatProducts, choiceToView, setChoiceToView } = useContext(DataContext);
    const { id, brand } = useParams();
    const { currentRating, allRatings, loadRating, reviews } = useLoadData();
    const [isLoading, setIsLoading] = useState(true);
    // Винаги дефинираме тези променливи, за да не нарушим реда на hooks
    const [productBrand, setProductBrand] = useState(null);
    const [product, setProduct] = useState(null);


    useEffect(() => {
        const findProductBrand = () => {
            if (choiceToView === 'dog') {
                return allDogProducts.find(product => product.name === brand);
            } else if (choiceToView === 'cat') {
                return allCatProducts.find(product => product.name === brand);
            }
            return null;
        };

        const foundBrand = findProductBrand();

        if (foundBrand) {
            setProductBrand(foundBrand);
            const foundProduct = foundBrand.types?.find(t => t.id == id);
            setProduct(foundProduct);
            if (foundProduct) {
                loadRating(foundProduct.name);
            }
        }


        const timer = setTimeout(() => setIsLoading(false), 200);
        return () => clearTimeout(timer);
    }, [choiceToView, brand, id]);


    if (isLoading) {
        return (
            <div className="loading-container">
                <p>Loading products...</p>
                <div className="spinner"></div>
            </div>
        );
    }

    // Проверка за ненамерена марка
    if (!productBrand || !product) {
        return <p className="error-message">⚠ No product found!</p>;
    }


    return (
        <>
            <main className="single-product-content">
                <Header product={product} currentRating={currentRating} allRatings={allRatings} />
                <Main
                    product={product}
                    currentRating={currentRating}
                    allRatings={allRatings}
                    reviews={reviews}
                    loadRating={loadRating}
                />
                <RestProducts
                    choiceToView={choiceToView}
                    setChoiceToView={setChoiceToView}
                    allCatProducts={allCatProducts}
                    allDogProducts={allDogProducts}
                />
            </main>

            <Footer />
        </>

    );
};

export default SingleProduct;

