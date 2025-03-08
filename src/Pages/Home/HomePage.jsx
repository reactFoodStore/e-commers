import Footer from './Footer';
import Header from './Header';
import Content from './Content/Content';
import { TbTruckDelivery } from "react-icons/tb";
import '@/Styles/homePage.css'



const HomePage = () => {


    return (
        <main className="home-page-container">
            <Header />

            <main className="delivery-info">
                <p>FREE SHIPPING  3-5 working days!</p>
                <TbTruckDelivery />
                <p>Treat your furry friend without the extra cost!</p>
            </main>

            <Content />

            <Footer />
        </main>
    );
}

export default HomePage;
