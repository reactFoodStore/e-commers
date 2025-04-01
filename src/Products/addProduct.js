import { db } from "@/Hooks/firebase";
import { doc, setDoc } from 'firebase/firestore'

// current Id = 36

const product = {
    id: 36,

    inStock: true,

    name: '',

    img: '',

    pictures: [
        '',
        '',
        ''
    ],

    title: ``,

    choiceItem: [
        {
            package: '11.5kg',
            price: 44.09,
            stock: true
        },
        {
            package: "Economy Pack: 2 x 11.5kg",
            price: 86.49,
            stock: true
        }
    ],

    description: [
        ``,
        ``,
        ``
    ],

    descriptionList: [
        ``,
        ``,
        ``,
        ``,
        ``,
        ``,
        ``,
        ``,
        ``,
    ],

    ingredients: [
        {
            ingredients: ``,

            additives: ``
        },

    ],

    constituents: [
        { name: 'protein', value: '22.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '3.5 %' },
        { name: 'ash', value: '6.7 %' },
        { name: 'calcium', value: '1.2 %' },
        { name: 'phosphorus', value: '0.8 %' },
        { name: 'magnesium', value: '0.09 %' },
        { name: 'potassium', value: '0.55 %' },
        { name: 'sodium', value: '0.35 %' },
    ],

    feedingTitle: ``,

    feeding: [
        { kilo: '2.5kg', grams: '55g' },
        { kilo: '5kg', grams: '90g' },
        { kilo: '7.5kg', grams: '125g' },
        { kilo: '10kg', grams: '150g' },
        { kilo: '15kg', grams: '205g' },
        { kilo: '20kg', grams: '255g' },
        { kilo: '25kg', grams: '305g' },
        { kilo: '30kg', grams: '345g' },
        { kilo: '35kg', grams: '390g' },
        { kilo: '40kg', grams: '430g' },
        { kilo: '50kg', grams: '510g' },
    ]
}

// добавяне на продукт
const onsubmitMovie = async () => {
    try {
        const productRef = doc(db, "DogProducts", 'BOSCH', "types", product.name);

        await setDoc(productRef, product);

        console.log(`Всички продукти са добавени успешно`);

    } catch (err) {
        console.error(err);
    }
};
//onsubmitMovie();







/*

 функция за откриване на продукт ако не извличаме всичко на веднъж


 const getCatProducts = async () => {
    const dogCollection = collection(db, 'DogProducts', brand, 'types');
    const catCollection = collection(db, 'CatProducts', brand, 'types');

    const search = async (collectionRef) => {
        try {
            const data = await getDocs(collectionRef);
            if (data.empty) return false;
            return data.docs.map(doc => ({ ...doc.data() }));
        } catch (err) {
            console.error("Error fetching data:", err);
            return false;
        }
    };

    let match = await search(dogCollection);
    if (!match) {
        match = await search(catCollection);
    }

    if (match) {
        const res = match.find(item => parseFloat(item.id) === parseFloat(id));
        if (res) {
            console.log( res.name, res.id);
            return res; 
        }
    }

    console.log("⚠ No matching product found!");
    return null; // Ако не намери продукт
};


*/
