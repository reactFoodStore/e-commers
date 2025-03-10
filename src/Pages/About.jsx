import { useState, useRef } from 'react';
import '../Styles/about.css';
import { Link } from 'react-router-dom';
import Footer from './Home/Footer';
import Swal from 'sweetalert2';

const About = () => {
  const subscribeRef = useRef(null);
  const [email, setEmail] = useState("");
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const scrollToSubscribe = (e) => {
    e.preventDefault(); // Предотвратява промяната на URL
    subscribeRef.current?.scrollIntoView({ behavior: 'smooth' }); // Плавно скролиране
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
   
    
    if (!trimmedEmail ) {
      Swal.fire({
        title: "Missing Information",
        text: "Please fill in all fields before submitting.",
        icon: "error"
      });
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid email address.",
        icon: "error"
      });
      return;
    }

    const message = ` I want to receive information about new products to this emial - ${email}`;
    const formData = new FormData(event.target);
    formData.append("access_key", "88725cb9-9085-43f0-bc3d-bc0abfaafd22");
    formData.append("message", message); 
    const json = JSON.stringify(Object.fromEntries(formData));
    
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Success!",
        text: "Thank you for choosing to stay informed. We will inform you about new products",
        icon: "success"
      }).then(() => {
        setEmail('');
      });
    } else {
      Swal.fire({ title: "Error", text: "Something went wrong. Please try again later.", icon: "error" });
      setEmail('')
    }
  };

  return (
    <>
      <section className="about">
        <h1>About Us</h1>

        <h2>Who We Are</h2>
        <p>Welcome to <strong>Zoo Store</strong> – your trusted online destination for high-quality pet food and accessories.</p>
        <p>We are committed to providing the best nutrition for your pets, ensuring their health and happiness.</p>
        <hr />

        <h2>Our Story</h2>
        <p>Our journey began with a passion for pets and the need for better nutrition. We wanted to create an online store that offers high-quality pet food from trusted brands at affordable prices.</p>
        <p>We are a small but dedicated online shop, carefully selecting the best products for your pets. While our current selection is limited, we are continuously working to expand our catalog with more brands, product categories, and accessories to meet your needs.</p>
        <p>If you'd like to stay updated on our latest product additions, feel free to <a href="#subscribe" onClick={scrollToSubscribe}>subscribe to our email list</a>. We’ll notify you when we introduce new products!</p>

        <h2>What We Offer</h2>
        <p>We specialize in premium pet food from top brands such as <strong>Royal Canin, Bosch, Eukanuba</strong>, and more. Every product is carefully selected to meet the specific dietary needs of dogs and cats at all life stages.</p>

        <h2>Why Choose Us?</h2>
        <ul>
          <li>Vet-approved premium pet food</li>
          <li>Fast & reliable UK-wide shipping</li>
          <li>Easy & secure payments with Stripe</li>
          <li>Friendly and responsive customer support</li>
        </ul>

        <h2>Contact Us</h2>
        <p>Have questions? Reach out to us at <Link to='/contact'>contact session...</Link></p>
        <hr />

        <h2 id="subscribe" ref={subscribeRef}>Stay Updated</h2>
        <p>We are constantly expanding our selection! If you’d like to receive updates on our latest products, special offers, and new categories, subscribe to our email list below:</p>

        <form onSubmit={onSubmit}>
          <label htmlFor="email">Enter your email:</label>
          <input
            type="email"
            name="_replyto"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required />
          <button type="submit">Subscribe</button>
        </form>
        <p className='final-text'>We respect your privacy and will only send occasional updates.</p>
      </section>

      <Footer />
    </>
  );
};

export default About;

