import { useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // За да хващаме текущия URL
import { getCookie } from './cookieHelper'; // Функция за проверка на съгласието за бисквитки

const PageViewTracker = () => {
    const location = useLocation(); // Вземаме текущия URL
    const userConsent = getCookie('user-consent'); // Проверяваме дали съществува съгласие

    useEffect(() => {
        // Ако потребителят е дал съгласие за бисквитки, изпращаме събитие към Google Analytics
        if (userConsent === 'accepted' && window.gtag) {
            window.gtag('event', 'page_view', {
                page_path: location.pathname + location.search, // Пътят на страницата + евентуалните параметри
            });
        }
    }, [location, userConsent]); // Всеки път когато се променя URL или състоянието на съгласието

    return null; // Този компонент не връща нищо за визуализация
};

export default PageViewTracker;
