import Footer from '../Pages/Home/Footer'
import { Link } from 'react-router-dom';
import '../Styles/return.css'

const ReturnPage = () => {
  return (
    <>
      
      <div className="return-policy-container">
        <div className="return-policy-content">
          <h1 className="return-policy-title">Return & Refund Policy – Zoo Store</h1>
          <p className="return-policy-text">Zoo Store is an online store dedicated to providing high-quality pet products. Our goal is to ensure the best customer service, including a fair and transparent return and refund policy.</p>

          <h2 className="return-policy-subtitle">Returning an Item</h2>
          <p className="return-policy-text">If you wish to return a product, please contact our customer service team within <strong>14 days</strong> of receiving your order.</p>
          <p className="return-policy-text">📩 Reach out to us through the customer service channels on our website, and we will respond within <strong>24/48 business hours</strong> with instructions on how to proceed.</p>

          <h3 className="return-policy-subtitle">To be eligible for a return, the item must be:</h3>
          <ul className="return-policy-list">
            <li> In its original packaging</li>
            <li> Unused and in perfect condition</li>
            <li> Complete with all accompanying accessories</li>
          </ul>

          <p className="return-policy-highlight">⚠️ Important: For sanitary reasons, food and hygiene products cannot be returned if they have been unsealed after delivery.</p>

          <h3 className="return-policy-subtitle">🔄 Return Costs:</h3>
          <p className="return-policy-text">For returns made at the customer's request (not due to defect), the return shipping costs are the responsibility of the customer. You can use your preferred courier service.</p>

          <h2 className="return-policy-subtitle">💳 Refund Process</h2>
          <p className="return-policy-text">We will issue a full refund via the original payment method, including any delivery costs, within <strong>14 days</strong> of receiving the returned item. If we have not arranged for the collection of the product, we may withhold the refund until we receive the goods or proof of return.</p>

          <h2 className="return-policy-subtitle">Returning a Defective or Incorrect Product</h2>
          <p className="return-policy-text">If you have received a wrong or defective product, please contact us immediately so we can provide further instructions.</p>

          <h3 className="return-policy-subtitle">📦 Process:</h3>
          <ol className="return-policy-list">
            <li> We will arrange for a courier to collect the incorrect or defective item.</li>
            <li> Once we receive and inspect the product, we will offer you:</li>
          </ol>
          <ul className="return-policy-list">
            <li>✅ A full refund via the original payment method OR</li>
            <li>✅ A replacement product</li>
          </ul>

          <p className="return-policy-highlight">📌 Important: The package must be securely closed to prevent loss or tampering during transportation.</p>

          <h2 className="return-policy-subtitle">Contact Us</h2>
          <p className="return-policy-text">If you have any questions, our customer service team is always here to help! 💙</p>
          <p className="return-policy-footer">📩 Contact us via our website: <Link to={'/contact'}> Contact sesion </Link> or : <b>reactFood.store@gmail.com</b></p>
        </div>
      </div>

      <Footer />
    </>
   
  );
}

export default ReturnPage;
