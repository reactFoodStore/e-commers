import { db } from "@/Hooks/firebase";
import { doc, getDocs, collection, setDoc } from 'firebase/firestore'

import logoEucanuba from "../assets/Logo's/eukanuba.webp";
import logoRoyal from "../assets/Logo's/royalCanin.webp";
import logoIams from "../assets/Logo's/iams-logo.webp"
import logoPurina from "../assets/Logo's/purina.webp"

/*
  //запазва данни в firebase
const onsubmitMovie = async () => {
    try {
        for (const product of CatProducts ) {
            for (const singleProduct of product.types) {
                const productRef = doc(db, "CatProducts", product.name, "types", singleProduct.name);

                await setDoc(productRef, singleProduct); // Записва продукта с име като ID
            }
        }
        console.log(`Всички продукти са добавени успешно`);
    } catch (err) {
        console.error(err);
    }
};
//onsubmitMovie();

*/



//функция за извличане на 1 марка от продуктите
const getCatProducts = async (brand) => {

    const movieCollectionRef = collection(db, 'CatProducts', brand, 'types')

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



const loadCatData = async () => {
    // Проверяваме дали данните вече са в sessionStorage
    const storedData = sessionStorage.getItem('allCatProducts');
    if (storedData) {
        // Ако данните са в sessionStorage, връщаме ги
        return JSON.parse(storedData);
    }

    // Извличаме данни за всяка марка
    const iams = await getCatProducts('IAMS');
    const royalCanin = await getCatProducts("ROYAL CANIN");
    const purina = await getCatProducts('PURINA');
    const eucanubaTypes = await getCatProducts('EUCANUBA');

    const AllCatProducts = [
        {
            name: "IAMS",
            types: iams,
            logo: logoIams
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
            name: "PURINA",
            types: purina,
            logo: logoPurina
        }
    ];
    // Записваме данните в sessionStorage за бъдеща употреба
    sessionStorage.setItem('allCatProducts', JSON.stringify(AllCatProducts));
    return AllCatProducts;
};

export const CatProducts = async () => {
    const catProducts = await loadCatData();
    return catProducts
}
