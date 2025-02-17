
import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const ProductReviews = () => {
    const location = useLocation();
    

    
    const reviews = location.state?.productData || []; // Взимаме предадените данни



    console.log(reviews);

    return (
        <div>
            <h2>Reviev</h2>
        </div>
    );
}

export default ProductReviews;
