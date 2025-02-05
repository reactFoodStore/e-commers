import { createContext, useState } from "react";
//import products from "../Products/product";





const DataContext = createContext({})

export const DataProvider = ({ children }) => {
    //Тук се създава всичко,което ще се използва в компонентите
    const [cart, setCart] = useState([])




    return (
        <DataContext.Provider value={{
            //Тук слагаме всичко,което ще се използва от компонентите
            cart, setCart, //products
        }}>
            {children}
        </DataContext.Provider>

    )
}

export default DataContext

/*
         Използване на провайдъра
    import { useContext } from "react";
    import DataContext from '../../context/DataContext';
    const {cart} = useContext(DataContext)

  
              site name
     zoostore.co.uk


     
         работен имейл
  email :  reactFood.store@gmail.com
  pass: reactFood.store25

             GitHub
        reactFoodStore
        pass: reactFood.store25


        

   
*/