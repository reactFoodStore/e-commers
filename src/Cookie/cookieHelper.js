
import Cookies from 'js-cookie';


// Функция за съхраняване на данни в бисквитка
export const setCookie = (name, value, days = 14) => {
    Cookies.set(name, value, { expires: days }); // тук дни = 14
};

// Функция за извличане на данни от бисквитка
export const getCookie = (name) => {
    return Cookies.get(name);
};

// Функция за изтриване на бисквитка
//removeCookie('user-consent');
