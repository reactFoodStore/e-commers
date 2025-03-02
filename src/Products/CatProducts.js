import { db } from "@/Hooks/firebase";
import { doc, getDocs, collection, setDoc } from 'firebase/firestore'

import { eukanuba } from "./Cat/Eucanuba/eucanubaCat";
import { iams } from "./Cat/IAMS/iams";
import { purina } from "./Cat/PURINA/purina";
import { royalCanin } from "./Cat/ROYAL CANIN/royialCanin";



import logoEucanuba from "../assets/Logo's/eukanuba.webp";
import logoRoyal from "../assets/Logo's/royalCanin.webp";
import logoIams from "../assets/Logo's/iams-logo.webp"
import logoPurina from "../assets/Logo's/purina.webp"


const CatProducts = [
  
    {
        name: "EUCANUBA",
        types: eukanuba,
        logo: logoEucanuba
        
    },
    {
        name: "IAMS",
        types: iams,
        logo: logoIams
    },
    {
        name: "PURINA",
        types: purina,
        logo: logoPurina

    },
    {
        name: "ROYAL CANIN",
        types: royalCanin,
        logo: logoRoyal

    }
]

export default CatProducts



/*

Качва всички продукти 
const onsubmitMovie = async () => {
    try {
        for (const product of CatProducts ) {
            for (const singleProduct of product.types) {
                const productRef = doc(db, "DogProducts", product.name, "types", singleProduct.name);

                await setDoc(productRef, singleProduct); // Записва продукта с име като ID
            }
        }
        console.log(`Всички продукти са добавени успешно`);
    } catch (err) {
        console.error(err);
    }
};
//onsubmitMovie();





//функция за извличане на 1 марка от продуктите
const getDogProducts = async (brand) => {

    const movieCollectionRef = collection(db, 'DogProducts', brand, 'types')

    try {
        const data = await getDocs(movieCollectionRef);

        if (data.empty) {
            console.log('No data');
        } else {
            const filteredData = data.docs.map((doc) => ({ ...doc.data() }));
            return filteredData
        }
    } catch (err) {
        console.error(err);
    }
};



const loadData = async () => {
    // Проверяваме дали данните вече са в sessionStorage
    const storedData = sessionStorage.getItem('allDogProducts');
    if (storedData) {
        // Ако данните са в sessionStorage, връщаме ги
        return JSON.parse(storedData);
    }

    // Извличаме данни за всяка марка
    const bosch = await getDogProducts('BOSCH');
    const royalCanin = await getDogProducts("ROYAL CANIN");
    const wolfOfWilderness = await getDogProducts('WOLF OF WILDERNESS');
    const eucanubaTypes = await getDogProducts('EUCANUBA');

    const AllDogProducts = [
        {
            name: "BOSCH",
            types: bosch,
            logo: logoBosch
        },
        {
            name: "EUCANUBA",
            types: eucanubaTypes,
            logo: logoEucanuba
        },
        {
            name: "ROYAL CANIN",
            types: royalCanin,
            logo: logoRoyal
        },
        {
            name: "WOLF OF WILDERNESS",
            types: wolfOfWilderness,
            logo: logoWolf
        }
    ];
    // Записваме данните в sessionStorage за бъдеща употреба
    sessionStorage.setItem('allDogProducts', JSON.stringify(AllDogProducts));
    return AllDogProducts;
};

export const DogProducts = async () => {
    const dogProducts = await loadData();
    return dogProducts
}
*/