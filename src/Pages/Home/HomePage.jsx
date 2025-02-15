import { useContext } from "react";
import DataContext from '@/context/DataContext';
import frontPic from '@/assets/front.webp'
import { TbTruckDelivery } from "react-icons/tb";
import '@/Styles/homePage.css'

const HomePage = () => {
    const { products } = useContext(DataContext)
    //console.log(products);


    return (
        <main className="home-page-container">
            <div className="pic-content">
                <img src={frontPic} alt="front-pic" className="front-pic" />
            </div>

            <div className="delivery-info">
                <p>Enjoy FREE SHIPPING across the UK on all items!</p>
                <TbTruckDelivery />
                <p>Treat your furry friend without the extra cost!</p>
            </div>

            <h2>We deliver the best food for your pet.</h2>
        </main>
    );
}

export default HomePage;
