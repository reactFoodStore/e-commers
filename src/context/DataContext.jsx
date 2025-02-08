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

  
                               site name
     zoostore.co.uk


     
                                  работен имейл
  email :  reactFood.store@gmail.com
  pass: reactFood.store25

                                      GitHub
        reactFoodStore
        pass: reactFood.store25


        !!! Tрябва да се промени с реалния url  когато се пусне сайта !!!
               Sitemap: https://e-commerse-store.netlify.app/sitemap.xml
               във файла robots.txt /  public folder
   

                                        stripe
                                reactFood.store@gmail.com
                                pass: react_Food.store25
                                Food food store Store

*/