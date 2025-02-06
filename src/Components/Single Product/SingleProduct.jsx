import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import products from "@/Products/product";
import "@/Styles/singleProduct.css";
import Header from "./Header/Header";
import Main from "./Main/Main";

const SingleProduct = () => {

    const { id, brand } = useParams();
    const productBrand = products.find((product) => product.name === brand);
    const product = productBrand.types.find((t) => t.id == id);
   

    console.log(product);


    return (
        <main className="single-product-content">
            
            <Header product={product} />

            <Main  product={product}/>

            <footer className="footer">

            </footer>
        </main>
    );
};

export default SingleProduct;
