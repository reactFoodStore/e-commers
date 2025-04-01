import '@/Styles/footer.css'
import logoVisa from "../../assets/Logo's/visa.webp"
import logoamerican from "../../assets/Logo's/american.webp"
import logodiscover from "../../assets/Logo's/discover.webp"
import logomasterCard from "../../assets/Logo's/masterCard.webp"
import logopaypal from "../../assets/Logo's/paypal.webp"
import { Link } from "react-router-dom";
import Tips from './Content/Tips'


const Footer = () => {
    const date = new Date
    const year = date.getFullYear()
    return (
        <footer className='home-page-footer'>

            <section className='payment-method'>
                <p>Payment methods:</p>
                <div>
                    <img src={logoVisa} alt="logo" loading='lazy' width={30} height={25} />
                    <img src={logoamerican} alt="logo" loading='lazy' width={30} height={20} />
                    <img src={logodiscover} alt="logo" loading='lazy' width={30} height={25} />
                    <img src={logomasterCard} alt="logo" loading='lazy' width={30} height={20} />
                    {/*<img src={logopaypal} alt="logo" loading='lazy' width={30} height={20} />*/}
                </div>

            </section>

            <main className='footer-links'>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/privacy-policy">Privacy policy</Link>
                <Link to="/return">Return policy</Link>
                <Link to="/terms-of-service">Terms of service</Link>
            </main>



            <main className='copyright-conten'>
                <p>&copy; Zoo Store {year}</p>
            </main>
        </footer>
    );
}

export default Footer;
