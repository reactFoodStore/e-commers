import { createContext, useState, useEffect } from "react";
import { DogProducts } from "../Products/DogProduct";
import { CatProducts } from "../Products/CatProducts";
import Header from "../Pages/Home/Header";
import Navbar from "../Pages/Navbar/Navbar";



const DataContext = createContext({});

export const DataProvider = ({ children }) => {

    const [cart, setCart] = useState([]);
    const [allDogProducts, setAllDogProducts] = useState([]);
    const [allCatProducts, setAllCatProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentCartState, setCurrentCartState] = useState(0)

    const [choiceToView, setChoiceToView] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem("choiceToView")) || '';
        } catch {
            sessionStorage.removeItem("choiceToView");
            return '';
        }
    });

    //  Възстановява cart от sessionStorage при първоначално зареждане
    useEffect(() => {
        const storedCart = sessionStorage.getItem("cart");

        if (storedCart) {
            try {
                setCart(JSON.parse(storedCart));
            } catch (error) {
                console.error("Error parsing cart from sessionStorage:", error);
            }
        }
    }, []);


    // Записва cart в sessionStorage всеки път когато се променя
    useEffect(() => {
        if (cart.length > 0) {
            try {
                sessionStorage.setItem("cart", JSON.stringify(cart));
            } catch (error) {
                console.error("Error saving cart to sessionStorage:", error);
            }
        } else {
            sessionStorage.removeItem("cart");
        }
    }, [cart]);


    //Записва избора за cat или dog за да го вземе при рефреш
    useEffect(() => {
        sessionStorage.setItem("choiceToView", JSON.stringify(choiceToView));
    }, [choiceToView]);


    // Зареждаме продуктите
    useEffect(() => {
        const storedDogData = sessionStorage.getItem("allDogProducts");
        const storedCatData = sessionStorage.getItem("allCatProducts");

        if (storedDogData && storedCatData) {
            try {
                const dogProducts = JSON.parse(storedDogData);
                const catProducts = JSON.parse(storedCatData);
                setAllCatProducts(catProducts);
                setAllDogProducts(dogProducts);
                setIsLoading(false);
                return;
            } catch {
                sessionStorage.removeItem("allDogProducts");
                sessionStorage.removeItem("allCatProducts");
            }
        }

        const fetchData = async () => {
            try {
                const dogProducts = await DogProducts();
                const catProducts = await CatProducts();
                sessionStorage.setItem("allDogProducts", JSON.stringify(dogProducts));
                sessionStorage.setItem("allCatProducts", JSON.stringify(catProducts));
                setAllDogProducts(dogProducts);
                setAllCatProducts(catProducts);
            } catch (error) {
                console.error("Error loading store products:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();

    }, []);


    if (isLoading) {
        return <div className="loading-container">
            <Navbar isLoading={isLoading} />
            <Header />
          
            <div className="spinner"></div>
        </div>;
    }


    return (
        <DataContext.Provider value={{
            cart, setCart, allDogProducts, allCatProducts,
            choiceToView, setChoiceToView, currentCartState, setCurrentCartState, isLoading,
           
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