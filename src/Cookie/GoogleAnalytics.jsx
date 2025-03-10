import  { useEffect } from 'react';
import { getCookie, setCookie } from './cookieHelper';

const GoogleAnalytics = () => {

    useEffect(() => {
        // Проверяваме дали потребителят е приел бисквитките
        const userConsent = getCookie('user-consent');

        if (userConsent === 'accepted') {
            // Ако е приел, зареждаме Google Analytics скрипта

            // Може да замени този идентификатор със своя собствен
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

    return null;
};

export default GoogleAnalytics;
