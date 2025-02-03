import React from 'react';
import { useParams } from "react-router-dom"
import { useContext } from "react";
import DataContext from '@/context/DataContext';
import ProductsBrand from '../Home Components/productsBrand';

const SingleProduct = () => {

    const { id } = useParams(); 
    const { brand } = useParams();
    const { products } = useContext(DataContext);
    const productBrand = products.find(product => product.name == brand)
    const product = (productBrand.types).find(t => t.id == id)
    console.log(product);



    return (
        <div>
            <ProductsBrand />

            <h2>{product.name}</h2>
        </div>
    );
}

export default SingleProduct;
