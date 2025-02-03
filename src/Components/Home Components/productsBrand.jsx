import { useContext, useState } from "react";
import DataContext from '@/context/DataContext';
import '@/Styles/productsBrand.css';
import { Link } from "react-router-dom";


const ProductsBrand = () => {

    const { products } = useContext(DataContext)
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
                            <img src={item.logo} alt="logo" />
                        </Link>
                    </li>
                )}
            </ul>


        </>

    );
}

export default ProductsBrand;
