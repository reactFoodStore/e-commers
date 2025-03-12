import { useState, useEffect, useContext } from "react";
import { BsCartCheck } from "react-icons/bs";
import { BsCart } from "react-icons/bs";
import DataContext from "@/context/DataContext";
import { Drawer, notification } from 'antd'; // Импортираме notification от Ant Design
import CartItems from "./CartItems";
import { loadStripe } from '@stripe/stripe-js';
import { Link } from 'react-router-dom';

const CartButton = () => {
    const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

    const [totalPrice, setTotalPrice] = useState('');
    const { cart, setCart } = useContext(DataContext);
    const [open, setOpen] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false); // Добавяме състояние за чекбокса

    useEffect(() => {
        const price = cart.reduce((total, item) => {
            const itemPrice = Math.round(parseFloat(item.totalPrice) * 100);
            return total + (isNaN(itemPrice) ? 0 : itemPrice);
        }, 0) / 100;

        setTotalPrice(price.toFixed(2));
    }, [cart]);

    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };

    const handlePurchase = async () => {
        if (!agreedToTerms) {
            notification.error({
                message: 'You must agree to the Terms of Service',
                placement: 'topRight',
                duration: 2
            });
            return;
        }

        const stripe = await stripePromise;
        const totalAmount = Math.round(parseFloat(totalPrice) * 100); // конвертиране в центове

        const response = await fetch('/.netlify/functions/create-checkout-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: cart,
                totalAmount,
            }),
        });

        const session = await response.json();

        if (session.id) {
            const { error } = await stripe.redirectToCheckout({ sessionId: session.id });
            if (error) {
                console.error('Stripe Checkout Error:', error);
            }
        } else {
            console.error("No session ID returned:", session);
        }
    };

    return (
        <>
            <div className="cart-info" onClick={showDrawer}>
                {cart.length === 0 ? (
                    <BsCart className="nav-cart-icon" />
                ) : (
                    <>
                        <BsCartCheck className="nav-cart-icon" />
                        <p>{cart.length}</p>
                    </>
                )}
            </div>

            <Drawer
                title="Cart"
                placement={'right'}
                closable={false}
                onClose={onClose}
                open={open}
            >
                <div className="drawer-cart-content">
                    <CartItems
                        cart={cart}
                        setCart={setCart}
                        totalPrice={totalPrice}
                    />
                    <div className="drawer-buttons-div">
                        <button onClick={onClose} className="close-drawer-button">Close</button>

                        {cart.length > 0 && (
                            <button
                                className="purchase-drawer-button"
                                onClick={handlePurchase}
                            >
                               Proces to Pay
                            </button>
                        )}
                    </div>

                    {cart.length > 0 && (
                        <div className="terms-checkbox">
                            <input
                                type="checkbox"
                                id="terms-checkbox"
                                checked={agreedToTerms}
                                onChange={() => setAgreedToTerms(!agreedToTerms)}
                            />
                            <label htmlFor="terms-checkbox">
                                I agree to the <Link to="/terms-of-service" onClick={onClose}>Terms of Service</Link>
                            </label>
                        </div>
                    )}
                </div>
            </Drawer>
        </>
    );
};

export default CartButton;


