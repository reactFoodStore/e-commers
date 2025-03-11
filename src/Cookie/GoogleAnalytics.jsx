import { useEffect, useContext, useState } from 'react';
import { getCookie } from './cookieHelper';
import DataContext from '../context/DataContext'

const GoogleAnalytics = () => {
    const { cart, currentCartState, setCurrentCartState } = useContext(DataContext)


    useEffect(() => {
        // Проверяваме дали потребителят е приел бисквитките
        const userConsent = getCookie('user-consent');

        if (userConsent === 'accepted') {

            const gaScript = document.createElement('script');
            gaScript.src = `https://www.googletagmanager.com/gtag/js?id=G-XEJS6ZX7MY`;
            gaScript.async = true;
            document.head.appendChild(gaScript);

            gaScript.onload = () => {
                // Инициализиране на Google Analytics
                window.dataLayer = window.dataLayer || [];
                function gtag() {
                    window.dataLayer.push(arguments);
                }
                gtag('js', new Date());
                gtag('config', 'G-XEJS6ZX7MY');
            };
        }
    }, []);

    // Следим промени в количката
    useEffect(() => {
        const cartLength = cart.length;

        if (cartLength !== currentCartState) {  
            if (cartLength > currentCartState) {
                gtag('event', 'add_to_cart', {
                    'event_category': 'Ecommerce',
                    'event_label': 'Product Added to Cart',
                });
            } else if (cartLength < currentCartState) {
                gtag('event', 'remove_from_cart', {
                    'event_category': 'Ecommerce',
                    'event_label': 'Product Removed from Cart',
                });
            }

            setCurrentCartState(cartLength);
        }
    }, [cart, currentCartState]); 


    return null;
};

export default GoogleAnalytics;


//премахва
