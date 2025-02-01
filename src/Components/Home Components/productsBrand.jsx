import { useContext } from "react";
import DataContext from '@/context/DataContext';
import '@/Styles/homePage.css';
import { Link } from "react-router-dom";


const ProductsBrand = () => {

    const { products } = useContext(DataContext)

    return (
        <ul className="ul-name-of-product">
            {products.map((item, i) =>
                <li key={i}><Link to={`/${item.name}`}>{item.name}</Link></li>
            )}
        </ul>
    );
}

export default ProductsBrand;
