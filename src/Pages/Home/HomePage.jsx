import Footer from './Footer';
import Header from './Header';
import Content from './Content/Content';
import '@/Styles/homePage.css'
import { useContext } from "react";
import DataContext from "@/context/DataContext";
import { Link } from 'react-router-dom';


const HomePage = () => {
    const { setChoiceToView } = useContext(DataContext);

    return (
        <main className="home-page-container">
            <Header />

            <main className="delivery-info">
                <p>FREE SHIPPING  3-5 working days!</p>

                <p>Treat your furry friend without the extra cost!</p>
            </main>

            <section className="dog-cat-links">
                <Link to='/cat/dry-food' onClick={() => setChoiceToView('cat')} >
                    <div className="cat-link" >
                        <img src="https://i.ibb.co/FbhJb4wJ/cat-Link-2.webp" alt="Selection of dry cat food" loading='lazy' />
                        <p>Dry Cat Food</p>
                    </div>
                </Link>

                <Link to='/dog/dry-food' onClick={() => setChoiceToView('dog')}>
                    <div className="dog-link" >
                        <p>Dry Dog Food</p>
                        <img src="https://i.ibb.co/4w8srSpk/dog.webp" alt="Selection of dry dog food" loading='lazy' />

                    </div>
                </Link>

            </section>

            <Content />

            <Footer />
        </main>
    );
}

export default HomePage;
