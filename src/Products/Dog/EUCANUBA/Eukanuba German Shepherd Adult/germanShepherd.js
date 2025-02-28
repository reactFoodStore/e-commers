//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/breed_nutrition/46042?activeVariant=46042.13

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Eukanuba German Shepherd Adult.webp'
import pic2 from './Eukanuba German Shepherd Adult1.webp'
import pic3 from './Eukanuba German Shepherd Adult2.webp'
import pic4 from './Eukanuba German Shepherd Adult3.webp'


export const germanShepherd = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba German Shepherd Adult',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4],

    title: `Dry food for adult German Shepherd dogs and Belgian Shepherd dogs, with a breed-specific recipe enriched with L-carnitine, 
            glucosamine and chondroitin to support joints, muscles and overall health.`,

    choiceItem: [
        {
            package: "12kg",
            price: 38.19
        },
        {
            package: "Economy Pack: 2 x 12kg",
            price: 74.79
        }
    ],

    description: [
        `The German Shepherd is one of the world's best-known dog breeds and is popular as a working dog or service dog 
            as well as making a loyal family companion. This Eukanuba German Shepherd Adult is a great choice for a complete dry food, 
            ailored to the unique nutritional needs of the breed. This dry food is intended as daily complete nutrition from the age 
            of 1 year old and is also suitable for Belgian Shepherd dogs.`,
        `Eukanuba German Shepherd Adult provides your pet with all the essential nutrients it needs for good health, 
            such as plenty of animal protein to help build and maintain strong muscles.
            This kibble is also enriched with prebiotics and beet pulp to ensure good digestive function, 
            and contains beneficial ingredients such as glucosamine, chondroitin and L-carnitine.`,
    ],

    descriptionList: [
        `Wholesome dry food for adult German Shepherd dogs and Belgian Shepherd dogs, from the age of 1 year`,
        `100% complete and balanced: recipe perfectly tailored to the needs of the breed, developed with the help of veterinarians`,
        `With high-quality protein: vital for growing and maintaining muscle mass`,
        `Enriched with prebiotic (FOS) and beet pulp: supports the normal digestive function and ensures optimum nutrient intake`,
        `Supports the joints: special recipe to ensure healthy mobility`,
        `Special kibble shape: works in combination with the DentaDefense system to support dental health`,
        `Tailored nutrient content: optimal ratios of proteins, fats, carbohydrates, vitamins and minerals`,
        `Contains L-carnitine, glucosamine and chondroitin`,
        `No artificial colours, flavours or GMOs`,
        `Practical resealable zip pouch`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (24% including chicken 14%, a natural source of glucosamine, 
                chondroitin sulfate and taurine), maize, rice, wheat, lard, fresh chicken (4%), dried beet pulp (2.8%), 
                chicken gravy, minerals (including sodium hexametaphosphate 0.38%), dried whole egg, 
                fructooligosaccharides (0.52%, a natural prebiotic), fish oil (a natural source of omega-3 fatty acids), 
                flaxseed, glucosamine (from animal tissue) (450mg/kg), chondroitin sulfate (45 mg/kg).  `,

            additives: `Nutritional physiological additives:
                Vitamin A (44,858 IU), vitamin C (56mg), vitamin D3 (1488 IU), vitamin E (249mg), beta carotene (5mg), 
                L-carnitine ( 50mg), copper sulfate pentahydrate (14mg), potassium iodide (2.7mg), 
                iron sulfate monohydrate (72mg), manganese sulfate monohydrate (41mg), zinc oxide ( 120mg), sodium selenite (0.11mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '23.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '1.7 %' },
        { name: 'ash', value: '6.4 %' },
        { name: 'calcium', value: '1.1 %' },
        { name: 'phosphorus', value: '0.85 %' },
        { name: 'omega-3 fats', value: '0.34 %' },
        { name: 'omega-6 fats', value: '2.19 %' }
    ],

    feedingTitle: `The given amounts are merely guidelines and can be adjusted accordingly to help your dog maintain an ideal bodyweight.
                Move your dog gradually onto an Eukanuba diet over a time frame of around 4 days. 
                Your dog may require more or less food depending on age, temperament and activity levels. 
                Ensure fresh drinking water is always available.`,

    feeding: [
        { kilo: '20kg', grams: '210 - 230g' },
        { kilo: '25kg', grams: '240 - 270g' },
        { kilo: '30kg', grams: '270 - 300g' },
        { kilo: '40kg', grams: '330 - 365g' },
        { kilo: '50kg', grams: '410 - 455g' },
    ]
}