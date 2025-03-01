import { createContext, useState, useEffect } from "react";
import { DogProducts } from "../Products/DogProduct";
import '@/Styles/singleBrandPage.css';

const DataContext = createContext({});

export const DataProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [allDogProducts, setAllDogProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Ново - следим дали зареждаме

    useEffect(() => {
        const storedData = sessionStorage.getItem("allDogProducts");

        if (storedData) {
            // Ако вече има данни в sessionStorage, ги използваме
            setAllDogProducts(JSON.parse(storedData));
            setIsLoading(false);

            console.log('Използваме данни от sessionStorage');

        } else {
            // Ако няма данни - правим заявка към Firestore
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
            <div className="spinner"></div>
        </div>; // Показваме нещо, докато зареждаме
    }

    return (
        <DataContext.Provider value={{
            cart, setCart, allDogProducts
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