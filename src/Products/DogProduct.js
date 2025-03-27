import logoBosch from "../assets/Logo's/Bosch.webp";
import logoEucanuba from "../assets/Logo's/eukanuba.webp";
import logoRoyal from "../assets/Logo's/royalCanin.webp";
import logoWolf from "../assets/Logo's/wolf.webp"
import { db } from "@/Hooks/firebase";
import { getDocs, collection } from 'firebase/firestore'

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
            name: "EUKANUBA",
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