import { Link } from 'react-router-dom';
import Footer from './Home/Footer'
import '../Styles/privacy.css'



const PrivacyPolicy = () => {
  return (
    <>
      <section className="privacy-policy">
        <h1>Privacy Policy</h1>
        <p className="updates"><strong>Last updated:</strong> 26.04.2025</p>

        <h2>Introduction</h2>
        <p>Welcome to <strong>Zoo Store</strong>!<br />
          We value your privacy and are committed to protecting your personal data. This Privacy Policy explains what data we process, how and why we use it, and what rights you have.
        </p>

        <h2>What Information Do We Collect?</h2>
        <p>We <strong>do not collect</strong> any personal data from our users. Our website does not require registration or login, and we do not store any customer data on our servers.</p>
        <p>However, if you choose to subscribe to our email updates for new products or promotions, we will store the email address you provide <strong>solely for the purpose of sending you these updates</strong>. We do not share, sell, or use your email for any other purpose.</p>
        <p>You can unsubscribe at any time by simply replying to our email with the word "STOP". Once we receive your request, we will remove your email from our mailing list immediately.</p>

        <h2>Payments and Data Processing</h2>
        <p>We use <strong>Stripe</strong> – a secure and well-established payment platform – to process payments. When you make a payment, Stripe may collect and process certain data, including your payment card details and shipping address.</p>
        <p>We receive the shipping details provided via Stripe <strong>solely for the purpose of order fulfillment</strong> but <strong>do not store</strong> them or use them for any other purposes.</p>
        <p>Stripe processes this data in accordance with its <strong>Privacy Policy</strong>, which you can review here: <a href="https://stripe.com/privacy" target="_blank">Stripe Privacy Policy</a></p>

        <h2>Cookies and Tracking Technologies</h2>
        <p>Our website may use <strong>cookies</strong> to enhance user experience. This includes:</p>
        <ul>
          <li>Functional cookies (to improve site performance)</li>
          <li>Analytical cookies (if we use Google Analytics or a similar tool)</li>
        </ul>
        <p>You can manage cookies through your browser settings.</p>

        <h2>Data Security</h2>
        <p>Although we do not store customer data, we implement secure methods to protect our website and work with trusted third parties such as Stripe for secure payment processing.</p>

        <h2>Your Rights</h2>
        <p>Since we do not store personal data, there is no data for us to provide, correct, or delete. However, if you have any questions, you can contact us.</p>

        <hr />

        <h2>Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at:</p>
        <p>📧 Email: <Link to='/contact'>Our contact section</Link> or <b>reactFood.store@gmail.com</b></p>

        <p>Thank you for choosing <strong>Zoo Store</strong>!</p>
      </section>


      <Footer />
    </>

  );
}

export default PrivacyPolicy;
