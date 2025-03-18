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
        return JSON.parse(sessionStorage.getItem("choiceToView")) || '';
        // Ако няма записано, остава празно - избор на вид продукт за раглеждане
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
        const storedDogData = sessionStorage.getItem("allDogProducts"); // взема dogProducts
        const storedCatData = sessionStorage.getItem("allCatProducts"); // взема CatProducts

        if (storedDogData && storedCatData) {
            setAllCatProducts(JSON.parse(storedCatData))
            setAllDogProducts(JSON.parse(storedDogData));
            setIsLoading(false);
        } else {
            const fetchData = async () => {
                const dogProducts = await DogProducts();
                const catProducts = await CatProducts();
                sessionStorage.setItem("allDogProducts", JSON.stringify(dogProducts));
                sessionStorage.setItem("allCatProducts", JSON.stringify(catProducts));
                setAllDogProducts(dogProducts);
                setAllCatProducts(catProducts);
                setIsLoading(false);
                //Следим размера на данните - max - 5мб 
               /*
                    const dogData= JSON.stringify(dogProducts);
                    const catData = JSON.stringify(catProducts)
                    const dataDog = new Blob([dogData])
                    const dataCat = new Blob([catData])
                    const dogSize = dataDog.size /(1024 *1024)
                    const catSize = dataCat.size /(1024 *1024)
                    console.log(catSize);
                    console.log(dogSize);
              */              
                
            };
            fetchData();
        }

    }, []);


    if (isLoading) {
        return <div className="loading-container">
            <Navbar isLoading={isLoading}/>
            <Header />
            <h1>Welcome to Zoo Store</h1>
            <h3> The best food for your pet.</h3>
            <div className="spinner"></div>
        </div>;
    }


    return (
        <DataContext.Provider value={{
            cart, setCart, allDogProducts, allCatProducts,
            choiceToView, setChoiceToView, currentCartState, setCurrentCartState, isLoading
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