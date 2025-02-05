import React from 'react';
import { Link } from "react-router-dom";

const ResponseButtons = ({products, handleClassChange, className}) => {
    return (
        <ul className={className}>
            {products.map((item, i) =>
                <li key={i}>
                    <Link to={`/${item.name}`} onClick={handleClassChange}>
                        <img src={item.logo} alt="logo" width="100" height="auto" loading="lazy" />
                    </Link>
                </li>
            )}
        </ul>
    );
}

export default ResponseButtons;
