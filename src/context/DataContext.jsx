import { createContext, useState } from "react";
const DataContext = createContext({})



export const DataProvider = ({ children }) => {
 
    const [cart, setCart] = useState([])




    return (
        <DataContext.Provider value={{
        
            cart, setCart, 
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

  
                              



*/