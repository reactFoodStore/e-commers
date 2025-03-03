import { useState, useEffect, useContext } from "react";
//import DogProducts from '@/Products/DogProduct'
import '@/Styles/productsBrand.css';
import { useLocation } from "react-router-dom";
import HeadComponent from "./HeadComponent";
import ResponseButtons from "./ResponseButtons";
import DataContext from "@/context/DataContext";

const ProductsBrand = () => {
    const location = useLocation();
    const [activeLink, setActiveLink] = useState(null);
    const [className, setClassName] = useState('hidden-brand');
    const { allDogProducts, CatProducts, choiceToView, setChoiceToView } = useContext(DataContext)

    const handleLinkClick = (itemName) => {
        setActiveLink(itemName);
    };

    const handleClassChange = () => {
        setClassName(prevClass => prevClass === 'hidden-brand' ? 'hidden-brand active' : 'hidden-brand');
    };

    useEffect(() => {
        const decodedPath = decodeURIComponent(location.pathname); // Декодираме URL-а
        const activeProduct = allDogProducts.find(product => `/${product.name}` === decodedPath);
        if (activeProduct) {
            setActiveLink(activeProduct.name);
        } else {
            setActiveLink(null);
        }
    }, [location]);

    return (
        <>
            <HeadComponent
                DogProducts={allDogProducts}
                handleClassChange={handleClassChange}
                handleLinkClick={handleLinkClick}
                activeLink={activeLink}
            />

            <ResponseButtons
                products={allDogProducts}
                handleClassChange={handleClassChange}
                className={className}
            />
        </>
    );
}

export default ProductsBrand;


