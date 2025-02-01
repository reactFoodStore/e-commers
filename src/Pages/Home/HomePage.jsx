import { useContext } from "react";
import DataContext from '@/context/DataContext';
import ProductsBrand from "@/Components/Home Components/productsBrand";
import '@/Styles/homePage.css'

const HomePage = () => {
    const { products } = useContext(DataContext)
    //console.log(products);


    return (
        <main className="home-page-container">

            <ProductsBrand />

            <h2>Home Page</h2>



        </main>
    );
}

export default HomePage;
