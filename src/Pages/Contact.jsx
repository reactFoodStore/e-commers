import '../Styles/contact.css';
import { CiMail } from "react-icons/ci";
import Swal from 'sweetalert2';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    // Функция за валидация на имейл
    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const onSubmit = async (event) => {
        event.preventDefault();

        // Trim стойностите, за да избегнем грешки
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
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

        const formData = new FormData(event.target);
        formData.append("access_key", "88725cb9-9085-43f0-bc3d-bc0abfaafd22");

        const json = JSON.stringify(Object.fromEntries(formData));

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            Swal.fire({
                title: "Message Sent!",
                text: "Thank you for reaching out! We'll respond as soon as possible.",
                icon: "success"
            }).then(() => {
                navigate(-1);
                setName('');
                setEmail('');
                setMessage('');
            });
        } else {
            Swal.fire({ title: "Error", text: "Something went wrong. Please try again later.", icon: "error" });
        }
    };

    return (
        <section className='contactForm'>
            <form onSubmit={onSubmit}>
                <h2>Contact Form</h2>

                <div className='input-box'>
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        type="text"
                        id="fullName"
                        className='field'
                        placeholder='Enter your name'
                        name='name'
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className='input-box'>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        className='field'
                        placeholder='Enter your email address'
                        name='email'
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className='input-box'>
                    <label htmlFor="message">Your Message</label>
                    <textarea
                        id="message"
                        name="message"
                        className='field mess'
                        placeholder='Enter your message'
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                </div>

                <button type='submit' title='Send' className='send-mail-form-button'>
                    <CiMail />
                </button>

                <button
                    type='button'
                    className='contact-form-close-button'
                    onClick={() => navigate(-1)}
                    title='Close'
                >
                    ✖
                </button>
            </form>
        </section>
    );
};

export default Contact;


