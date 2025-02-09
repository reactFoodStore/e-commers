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




                                за тестовото плащане ще влезем с 
                                npx netlify-cli dev
                      и ще го стартира на   http://localhost:8888/


                      stripe login

stripe listen --forward-to http://localhost:8888/.netlify/functions/webhook
> Ready! You are using Stripe API Version [2025-01-27.acacia]. Your webhook signing secret is !!!! whsec_22f8616a9cd54a61fe10572392c6190ab2303f657a25f326884d2554926e7374 (^C to quit)



VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51QqF2EFSJiaIA14giwy1QINtGyp4jRNBKUQ4ubwdJ944UXqZLvp4a4nzVRfDsn5bqvHor3QlWNC5sGy2slftRxkc00QUaEiBRv

STRIPE_SECRET_KEY=sk_test_51QqF2EFSJiaIA14gPqgxvIliywxlntx0uXRvEjlqW8B3Xefw4s37MAnXC1yre1lxsn2q4JHPsDsPPYI33v78FHwZ00vKk47IFm

STRIPE_WEBHOOK_SECRET= whsec_22f8616a9cd54a61fe10572392c6190ab2303f657a25f326884d2554926e7374

BASE_URL=https://e-commerse-store.netlify.app




Тестови данни за картата:
Тестова карта (успешно плащане):

Номер на картата: 4242 4242 4242 4242
Дата на изтичане: Всеки бъдещ месец и година (например 12/24)
CVC: 123
Тестова карта (плащане, което ще бъде отказано):

Номер на картата: 4000 0000 0000 9995 (за отказано плащане)
Дата на изтичане: Всеки бъдещ месец и година (например 12/24)
CVC: 123



*/