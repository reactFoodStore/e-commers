import React from 'react';
import { useParams } from "react-router-dom"
import { useContext } from "react";
import DataContext from '@/context/DataContext';
import ProductsBrand from '../Home Components/productsBrand';
import '@/Styles/brandPage.css'

const BrandPage = () => {
    const { products } = useContext(DataContext);
    const { brand } = useParams(); //Извлича id от url (http://localhost:3000/products/productPage/1)-в случая 1
    const productBrand = products.find(product => product.name == brand)
    const models = productBrand.types
    console.log(models);

    return (
        <>
            <ProductsBrand />
            <main className='brand-page-container'>

                {models.map((product, i) =>
                    <div key={i} className='product-short-description'>
                        <img src={product.img} alt="" />
                        <section>
                            <p>{product.name}</p>
                            <kbd>Price: &pound;<b>{product.choiceItem[0].price}</b> </kbd>

                            {product.inStock ?
                                <span className='in-stock'>In Stock ✔</span>
                                :
                                <span className='oth-of-order'>Out of stock ✖</span>
                            }
                        </section>
                    </div>
                )}

            </main>
        </>

    );
}

export default BrandPage;
