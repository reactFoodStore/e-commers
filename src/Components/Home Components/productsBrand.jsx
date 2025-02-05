import {  useState } from "react";
import products from "@/Products/product";
import '@/Styles/productsBrand.css';
import { Link } from "react-router-dom";


const ProductsBrand = () => {

    
    const [className, setClassName] = useState('hidden-brand' || 'hidden-brand active')
    const handleClassChange = () => {
        setClassName(prevClass => prevClass === 'hidden-brand' ? 'hidden-brand active' : 'hidden-brand');
    }

    return (
        <>
            <ul className="ul-name-of-product">

                {products.map((item, i) =>
                    <li key={i}>
                        <Link to={`/${item.name}`}>{item.name}</Link>
                    </li>
                )}

                <div className="after-div-brand" onClick={handleClassChange}>Our products...</div>
            </ul>

            <ul className={className}>

                {products.map((item, i) =>
                    <li key={i}>
                        <Link to={`/${item.name}`} onClick={handleClassChange}>
                            <img src={item.logo} alt="logo" width="100" height="auto" loading="lazy" />
                        </Link>
                    </li>
                )}
            </ul>


        </>

    );
}

export default ProductsBrand;
