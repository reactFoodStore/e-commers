import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, child } from "firebase/database";
import { getFirestore } from 'firebase/firestore'

// Firebase конфигурация
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};
// Инициализиране на Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
export const db = getFirestore(app) //за данни


// Асинхронна функция за запис на продукт
export const saveProduct = async (productName, newRating,  newReview, averralRating) => {
    try {
        const productRef = ref(database, `products/${productName}`);

        await set(productRef, {
            'Ratings': newRating,
            'Averral': averralRating,
            'Comments': newReview,
        });

        //console.log("Данните са записани успешно.");
        
    } catch (error) {
        //console.error("Грешка при записване:", error);
    }
};

// Асинхронна функция за изтегляне на продукти
export const fetchProducts = async () => {
    try {
        const dbRef = ref(database);
        const snapshot = await get(child(dbRef, 'products'));
        if (snapshot.exists()) {
            return snapshot.val()
            //console.log(snapshot.val());
            // Връщаме извлечените данни
        } else {
            console.log("Няма налични данни.");
            return null;
        }
    } catch (error) {
        console.error("Грешка при изтегляне на данни:", error);
        throw error; 
    }
};

