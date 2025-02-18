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
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const onSubmit = async (event) => {
        event.preventDefault();

        // Проверка дали имейлът е валиден
        if (!isValidEmail(email)) {
            Swal.fire({
                title: "Invalid Email",
                text: "Please enter a valid email address.",
                icon: "error"
            });
            return;
        }

        const formData = new FormData(event.target);
        formData.append("access_key", "88725cb9-9085-43f0-bc3d-bc0abfaafd22");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            Swal.fire({
                title: "Your message was sent!",
                text: "Thank you for contacting us! We will answer you as soon as possible!",
                icon: "success"
            }).then(() => {
                navigate(-1);
                setEmail('');
                setMessage('');
                setName('');
            });
        } else {
            Swal.fire({
                title: "Error Sending Message",
                text: "Something went wrong. Please try again later.",
                icon: "error"
            });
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
                        className='field'
                        placeholder='Enter your name'
                        name='name'
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className='input-box'>
                    <label htmlFor="email">Email</label>
                    <input
                        type="text"
                        className='field'
                        placeholder='Enter your email address'
                        name='email'
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className='input-box'>
                    <label htmlFor="message">Your Message</label>
                    <textarea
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

