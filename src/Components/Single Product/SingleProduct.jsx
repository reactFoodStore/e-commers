import { useParams } from "react-router-dom";
//import DogProducts from "@/Products/DogProduct";
import "@/Styles/singleProduct.css";
import Header from "./Header/Header";
import Main from "./Main/Main";
import useLoadData from '@/Hooks/LoadData';
import { useEffect, useContext } from "react";
import DataContext from "@/context/DataContext";

const SingleProduct = () => {
    const {
        currentRating,
        allRatings,
        loadRating,
        reviews
    } = useLoadData()

    const { allDogProducts, allCatProducts, choiceToView } = useContext(DataContext)
    const { id, brand } = useParams();
    const productBrand = allDogProducts.find((product) => product.name === brand);
    const product = productBrand.types.find((t) => t.id == id);

    useEffect(() => {
        loadRating(product.name);
    }, [])


    return (
        <main className="single-product-content">

            <Header
                product={product}
                currentRating={currentRating}
                allRatings={allRatings}
            />

            <Main
                product={product}
                currentRating={currentRating}
                allRatings={allRatings}
                reviews={reviews}
                loadRating={loadRating}
            />

            <footer className="footer">

            </footer>
        </main>
    );
};

export default SingleProduct;
