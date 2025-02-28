//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/royal_canin_size/giant/13522?activeVariant=13522.19

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Royal Canin Giant Adult.webp'
import pic2 from './Royal Canin Giant Adult1.webp'
import pic3 from './Royal Canin Giant Adult2.webp'
import pic4 from './Royal Canin Giant Adult3.webp'
import pic5 from './Royal Canin Giant Adult4.webp'
import pic6 from './Royal Canin Giant Adult5.webp'
import pic7 from './Royal Canin Giant Adult6.webp'


export const giantAdult = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Giant Adult',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6, pic7],

    title: `Wholesome dry food for giant adult dogs over 45kg from 18/24 months, with taurine for heart function, 
            as well as antioxidants and vitamin E, with extra-large kibble to slow your dog's eating`,

    choiceItem: [
        {
            package: "15kg + 3kg free!",
            price: 54.99
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 108.49
        }
    ],

    description: [
        `If your dog weighs over 45kg, it is one of the giants among breeds. 
            Extra-large breed dogs need food that is tailored to their needs and provides 
            them with all the nutrients they need for a vital dog's life.`,
        `Royal Canin Giant Adult consists of extra large kibble that encourages your pet to chew and thus prevents it from gulping down the food.
            Royal Canin Giant Adult provides your dog with valuable taurine, which can support normal heart function. 
            There are also important minerals, vitamins and an antioxidant complex that can contribute to natural mobility and the body's own defences.`,
    ],

    descriptionList: [
        `High-quality dry food for giant breed dogs over 45kg `,
        `Normal mobility: special combination of minerals and other nutrients can support the natural function of the musculoskeletal system`,
        `Digestion: highly-digestible proteins and dietary fibres can contribute to optimal digestion`,
        `Vitality: vitamin E helps to protect cells from oxidative stress`,
        `Good acceptance: particularly flavourful and aromatic`,
        `Premium quality: strictly controlled production`,
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein, wheat flour, animal fat, maize flour, 
                        maize, vegetable fibres, hydrolysed animal protein, maize gluten, beet pulp, 
                        wheat gluten, minerals, soya oil, yeast products, fish oil, algal oil Schizochytrium sp.,
                        glucosamine from fermentation, marigold meal, hydrolysed cartilage [source of chondroitin].`,

            additives: `Nutritional additives:
                        Vitamin A (15,700 IU), vitamin D3 (1000 IU), iron (31mg), iodine (3.1mg), copper (10mg), manganese (40mg), zinc (131mg), selenium (0.05mg).
                        Technological additives:
                        Clinoptilolite of sedimentary origin (10g), preservatives, antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '28.0 %' },
        { name: 'fat', value: '20.0 %' },
        { name: 'fibre', value: '3.2 %' },
        { name: 'ash', value: '6.1 %' },
    ],

    feedingTitle: `The amounts stated here are guidelines only and should be adapted to meet your dog's specific dietary needs.<br/>
                  Ensure fresh drinking water is always available.`,

    feeding: [
        { kilo: '45kg', grams: '477g' },
        { kilo: '55kg', grams: '554g' },
        { kilo: '60kg', grams: '592g' },
        { kilo: '75kg', grams: '699g' },
        { kilo: '85kg', grams: '768g' },
        { kilo: '100kg', grams: '868g' }
    ]
}