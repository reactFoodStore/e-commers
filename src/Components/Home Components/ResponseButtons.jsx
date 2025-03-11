import React from 'react';
import { Link } from "react-router-dom";

const ResponseButtons = ({
    allDogProducts,
    handleClassChange,
    classNameDog,
    classNameCat,
    allCatProducts }) => {

    const renderProducts = (products, className, type) => (
        <ul className={className}>
            {products.map((item, i) => (
                <li key={i}>
                    <Link to={`/${item.name}`} onClick={()=>handleClassChange(type)}>
                        <img src={item.logo} alt="logo" width="100" height="auto" loading="lazy" />
                    </Link>
                </li>
            ))}
        </ul>
    );

    return (
        <>
           
            {renderProducts(allCatProducts, classNameCat, 'cat')}
            {renderProducts(allDogProducts, classNameDog, 'dog')}
        </>
    );
}

export default ResponseButtons;
