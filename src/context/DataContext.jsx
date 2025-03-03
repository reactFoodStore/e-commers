import { createContext, useState, useEffect } from "react";
import { DogProducts } from "../Products/DogProduct";
import '@/Styles/singleBrandPage.css';

import CatProducts from "../Products/CatProducts";


const DataContext = createContext({});

export const DataProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [allDogProducts, setAllDogProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [choiceToView, setChoiceToView] = useState('') //какъв продукт визуализираме cat- dog

    // 📌 Възстановяване на cart от sessionStorage при първоначално зареждане
    useEffect(() => {
        const storedCart = sessionStorage.getItem("cart");

        if (storedCart) {
            try {
                setCart(JSON.parse(storedCart)); // Опитайте се да парснете данните
            } catch (error) {
                console.error("Error parsing cart from sessionStorage:", error);
            }
        }
    }, []);

    // 📌 Записване на cart в sessionStorage всеки път когато се променя
    useEffect(() => {
        if (cart.length > 0) {
            try {
                sessionStorage.setItem("cart", JSON.stringify(cart)); // Записване на cart в sessionStorage
            } catch (error) {
                console.error("Error saving cart to sessionStorage:", error);
            }
        } else {
            sessionStorage.removeItem("cart"); // Ако кошницата е празна, премахваме записа от sessionStorage
        }
    }, [cart]);


    useEffect(() => {
        sessionStorage.setItem("choiceToView", JSON.stringify(choiceToView));
    }, [choiceToView]);

    // Зареждаме продуктите
    useEffect(() => {
        const storedData = sessionStorage.getItem("allDogProducts");
        const storedChoiceToView = sessionStorage.getItem("choiceToView")
        
        if (storedChoiceToView) { setChoiceToView(JSON.parse(storedChoiceToView))}

        if (storedData) {
            setAllDogProducts(JSON.parse(storedData));
            setIsLoading(false);
            console.log('Използваме данни от sessionStorage');
        } else {
            const fetchData = async () => {
                const products = await DogProducts();
                sessionStorage.setItem("allDogProducts", JSON.stringify(products));
                setAllDogProducts(products);
                setIsLoading(false);
                console.log('Използваме данните от Firebase');
            };
            fetchData();
        }
    }, []);

    if (isLoading) {
        return <div className="loading-container">
            <h1>Zoo Store</h1>
            <h3> The best food for your pet.</h3>
            <div className="spinner"></div>
        </div>;
    }

    return (
        <DataContext.Provider value={{
            cart, setCart, allDogProducts, CatProducts,
            choiceToView, setChoiceToView
        }}>
            {children}
        </DataContext.Provider>
    );
};

export default DataContext;






/*
                       Използване на провайдъра
    import { useContext } from "react";
    import DataContext from '../../context/DataContext';
    const {cart} = useContext(DataContext)

  
                              



*/