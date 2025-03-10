import { useEffect, useState } from 'react';
import CookieConsent from 'react-cookie-consent';
import { setCookie, getCookie } from './cookieHelper';
import '../Styles/cookie.css';

const Cookie = () => {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        // Проверяваме дали съществува бисквитка с съгласие
        const userConsent = getCookie('user-consent');
        if (userConsent === 'accepted') {
            // Ако потребителят вече е приел съгласието, не показваме банера
            return;
        }

        // Изчакваме 2 секунди и показваме банера
        const timer = setTimeout(() => {
            setShowBanner(true);
        }, 2000);

        return () => clearTimeout(timer); // Чистим таймера при размонтиране на компонента
    }, []);

    // Функция за проследяване на събитие в Google Analytics
    const handleAccept = () => {
        // Проследяване на събитието в Google Analytics
        gtag('event', 'button_click', {
            'event_category': 'Cookie Consent',
            'event_label': 'Accept Cookies Button'
        });

        // Записваме съгласието на потребителя
        setCookie('user-consent', 'accepted');
    };

    return (
        <CookieConsent
            location="bottom"
            buttonText="Accept"
            cookieName="user-consent"
            expires={14}  // Съгласие за 14 дни
            onAccept={handleAccept}  // Използваме новата функция
            onDecline={() => setCookie('user-consent', 'declined')}
            declineButtonText="No, thanks"
            enableDeclineButton
            containerClasses={`cookieConsent ${showBanner ? 'show' : ''}`} // Добавяме динамичен клас
            buttonStyle={{
                backgroundColor: "#4CAF50", // Зелен бутон
                color: "#fff",
                padding: "4px 9px",
                borderRadius: "1px",
                cursor: "pointer",
                border: "none",
                fontSize: "14px"
            }}
        >
            Cookies are used on this site to enhance your experience and help us understand site usage for future improvements.
        </CookieConsent>
    );
}

export default Cookie;







