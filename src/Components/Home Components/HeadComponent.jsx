import React from 'react';
import { Link } from "react-router-dom";

const HeadComponent = ({products, handleClassChange,
     handleLinkClick, activeLink}) => {

    return (
        <ul className="ul-name-of-product">
            {products.map((item, i) => (
                <li key={i}>
                    <Link
                        to={`/${item.name}`}
                        onClick={() => handleLinkClick(item.name)}
                        className={activeLink === item.name ? 'active2' : ''}
                    >
                        {item.name}
                    </Link>
                </li>
            ))}
            <div className="after-div-brand" onClick={handleClassChange}>Our products...</div>
        </ul>
    );
}

export default HeadComponent;
