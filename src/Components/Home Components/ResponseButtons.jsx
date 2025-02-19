import React from 'react';
import { Link } from "react-router-dom";

const ResponseButtons = ({DogProducts, handleClassChange, className}) => {
    return (
        <ul className={className}>
            {DogProducts.map((item, i) =>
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
