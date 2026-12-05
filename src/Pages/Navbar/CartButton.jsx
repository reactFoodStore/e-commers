import { useState, useEffect } from "react";
import { FaCartArrowDown } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { Drawer, notification } from 'antd'; // Импортираме notification от Ant Design
import CartItems from "./CartItems";
import { loadStripe } from '@stripe/stripe-js';
import { Link } from 'react-router-dom';
import { Badge, Space } from 'antd';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CartButton = ({ cart, setCart }) => {
    const [openDrawer, setOpenDrawer] = useState(false);
    const [totalPrice, setTotalPrice] = useState(0);
    const [agreedToTerms, setAgreedToTerms] = useState(false); // Добавяме състояние за чекбокса
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    useEffect(() => {
        const price = cart.reduce((total, item) => {
            const itemPrice = Math.round(parseFloat(item.totalPrice) * 100);
            return total + (isNaN(itemPrice) ? 0 : itemPrice);
        }, 0) / 100;

        setTotalPrice(price.toFixed(2));
    }, [cart]);

    const onClose = () => {
        setOpenDrawer(false);
    };

    const showDrawer = () => {
        setOpenDrawer(prev => !prev);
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

        setIsCheckingOut(true);
        localStorage.setItem(
            'url',
            `${window.location.pathname}${window.location.search}${window.location.hash}`
        );

        try {
            const stripe = await stripePromise;
            const response = await fetch('/.netlify/functions/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items: cart }),
            });
            const session = await response.json();

            if (!response.ok || !session.id) {
                throw new Error(session.error || 'Unable to start checkout');
            }

            const { error } = await stripe.redirectToCheckout({ sessionId: session.id });
            if (error) throw error;
        } catch (error) {
            console.error('Stripe Checkout Error:', error);
            notification.error({
                message: 'Checkout failed',
                description: 'Please try again in a moment.',
                placement: 'topRight',
                duration: 3,
            });
        } finally {
            setIsCheckingOut(false);
        }
    };


    return (
        <>
            <div className="cart-info" onClick={showDrawer} >
                {cart.length === 0 ? (
                    <FaShoppingCart className="nav-cart-icon" size={20}/>
                ) : (
                    <>
                        <Space size="middle" >
                            <Badge count={cart.length} size="small" >
                                <FaShoppingCart className="nav-cart-icon" size={21} />
                            </Badge>
                        </Space>
                    </>
                )}
            </div>

            <Drawer
                title="Cart"
                placement={'right'}
                closable={false}
                onClose={onClose}
                open={openDrawer}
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
                                disabled={isCheckingOut}
                            >
                                {isCheckingOut ? 'Processing...' : 'Proceed to Pay'}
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


