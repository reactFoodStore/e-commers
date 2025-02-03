import React from 'react';
import { useParams } from "react-router-dom"
import { useContext } from "react";
import DataContext from '@/context/DataContext';

const SingleProduct = () => {

    const { id } = useParams(); //Извлича id от url (http://localhost:3000/products/productPage/1)-в случая 1
    const { products } = useContext(DataContext);
    const product = products.find(item => item.types.filter(t => t.id === id))
    console.log(product);

    return (
        <div>
            Test
        </div>
    );
}

export default SingleProduct;
