import { useParams } from "react-router-dom";
//import DogProducts from "@/Products/DogProduct";
import "@/Styles/singleProduct.css";
import Header from "./Header/Header";
import Main from "./Main/Main";
import useLoadData from '@/Hooks/LoadData';
import { useEffect, useContext, useState } from "react";
import DataContext from "@/context/DataContext";

const SingleProduct = () => {
    const { allDogProducts, allCatProducts, choiceToView } = useContext(DataContext);
    const { id, brand } = useParams();
    const { currentRating, allRatings, loadRating, reviews } = useLoadData();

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
        setProductBrand(foundBrand);

        if (foundBrand) {
            const foundProduct = foundBrand.types?.find(t => t.id == id);
            setProduct(foundProduct);
            if (foundProduct) {
                loadRating(foundProduct.name);
            }
        }
    }, [allDogProducts, allCatProducts, choiceToView, brand, id]);

    // Проверка за ненамерена марка
    if (!productBrand) {
        return <p className="error-message">⚠ Продуктовата марка не е намерена!</p>;
    }

    // Проверка за ненамерен продукт
    if (!product) {
        return <p className="error-message">⚠ Продуктът не е намерен!</p>;
    }

    return (
        <main className="single-product-content">
            <Header product={product} currentRating={currentRating} allRatings={allRatings} />

            <Main
                product={product}
                currentRating={currentRating}
                allRatings={allRatings}
                reviews={reviews}
                loadRating={loadRating}
            />

            <footer className="footer"></footer>
        </main>
    );
};

export default SingleProduct;

