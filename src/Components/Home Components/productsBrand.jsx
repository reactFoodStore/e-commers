import { useState, useEffect } from "react";
import products from "@/Products/product";
import '@/Styles/productsBrand.css';
import { useLocation } from "react-router-dom";
import HeadComponent from "./HeadComponent";
import ResponseButtons from "./ResponseButtons";

const ProductsBrand = () => {
    const location = useLocation();
    const [activeLink, setActiveLink] = useState(null);
    const [className, setClassName] = useState('hidden-brand');

    const handleLinkClick = (itemName) => {
        setActiveLink(itemName);
    };

    const handleClassChange = () => {
        setClassName(prevClass => prevClass === 'hidden-brand' ? 'hidden-brand active' : 'hidden-brand');
    };

    useEffect(() => {
        const decodedPath = decodeURIComponent(location.pathname); // Декодираме URL-а
        const activeProduct = products.find(product => `/${product.name}` === decodedPath);
        if (activeProduct) {
            setActiveLink(activeProduct.name);
        } else {
            setActiveLink(null);
        }
    }, [location]);

    return (
        <>
            <HeadComponent
                products={products}
                handleClassChange={handleClassChange}
                handleLinkClick={handleLinkClick}
                activeLink={activeLink}
            />

            <ResponseButtons
                products={products}
                handleClassChange={handleClassChange}
                className={className}
            />
        </>
    );
}

export default ProductsBrand;


