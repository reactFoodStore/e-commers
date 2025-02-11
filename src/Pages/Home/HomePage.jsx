import { useContext } from "react";
import DataContext from '@/context/DataContext';
import frontPic from '@/assets/front.webp'
import '@/Styles/homePage.css'

const HomePage = () => {
    const { products } = useContext(DataContext)
    //console.log(products);


    return (
        <main className="home-page-container">
            <div className="pic-content">
                <img src={frontPic} alt="front-pic" className="front-pic" />
                <p>Free delivery</p>
            </div>





        </main>
    );
}

export default HomePage;
