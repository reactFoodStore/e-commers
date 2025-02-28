//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/senior/14664?activeVariant=14664.19

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Eukanuba Thriving Mature Medium Breed Chicken.webp'
import pic2 from './Eukanuba Thriving Mature Medium Breed Chicken1.webp'
import pic3 from './Eukanuba Thriving Mature Medium Breed Chicken2.webp'
import pic4 from './Eukanuba Thriving Mature Medium Breed Chicken3.webp'
import pic5 from './Eukanuba Thriving Mature Medium Breed Chicken4.webp'


export const thrivingMature = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Thriving Mature Medium Breed Chicken',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5],

    title: `Senior dry food for medium breed adult dogs over 7 years old, made with fresh chicken,
             calcium for the bones and omega fatty acids for skin and coat, as well as key nutrients for overall health.`,

    choiceItem: [
        {
            package: "15kg",
            price: 40.39
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 79.19
        }
    ],

    description: [
        `Even if your dog is not what you would think of as "old", every year its nutritional needs will be changing. 
            This Eukanuba Thriving Mature Medium Breed Chicken has been designed to support dogs as they approach the more advanced years of their lives. 
            The kibble is nutrient-rich and balanced, perfect for helping your older dog to enjoy its golden years!`,
        `Eukanuba Thriving Mature Medium Breed Chicken is a complete dry food for senior dogs over 7 years old, 
            made with a high meat content. It contains plenty of poultry, which is easy to digest and offers your dog protein. 
            This is essential in maintaining lean muscle. Eukanuba Thriving Mature Medium Breed Chicken also contains calcium and other minerals, 
            omega-fatty acids, fibre and antioxidants. This dog food also supports digestion, a healthy immune system, skin and coat health,
            and strong bones.`,
    ],

    descriptionList: [
        `Balanced dry food for medium breed dogs (10-25kg) between the ages of 7-10 years`,
        `Tailored recipe: specially designed to meet the needs of medium breed dogs in later years, as well as supporting weight control`,
        `Rich in poultry: source of high-quality protein, essential in maintaining muscle`,
        `Fresh chicken: full of flavour and easy to digest`,
        `With calcium: to keep bones healthy`,
        `Source of glucosamine and chondroitin: natural components of cartilage`,
        `Supports dental health: with hexagonal kibble shape and DentaDefense formula`,
        `Immune system: contains antioxidants (vitamins C and E) to keep the immune system strong`,
        `Selected fibre: contains a mix of beet plp and prebiotics to support gut function`,
        `Beneficial omega fatty acids: contains omega-3 and omega-6 to keep skin and coat healthy`,
        `Complete: nutritious recipe with vitamins, minerals, trace elements and plant extracts`,
        `Contains L-carnitine`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (19%, incl. 11% chicken, a natural source of glucosamine, 
                        chondroitin sulphate and taurine), fresh chicken (19%), maize, wheat, oats, barley, millet, 
                        dried sugar beet pulp (2.9%), poultry fat, fish meal (a natural source of omega-3 fatty acids), 
                        chicken gravy, minerals (incl. 0.33% sodium hexametaphosphate), dried whole egg, 
                        fructo-oligosacchardies (0.24%, a natural prebiotic), glucosamine (0.04%, from animal tissue).`,

            additives: `Nutritional additives:
                        Vitamin A (47,877 IU), vitamin C (60mg), vitamin D3 (1589 IU), vitamin E (266mg), beta-carotene (5.2mg), L-carnitine (50mg), cupric sulphate pentahydrate (8mg), potassium iodide (1.1mg), manganous sulphate monohydrate (3.7mg), zinc oxide (93mg), sodium selenite (0.03mg).
                        Natural antioxidants:
                        Tocopherol extracts from vegetable oil (65mg).
                        Flavourings:
                        Organic rosemary extract (37mg), tea extract (18mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '26.0 %' },
        { name: 'fat', value: '12.0 %' },
        { name: 'fibre', value: '2.1 %' },
        { name: 'ash', value: '6.1 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '1.1 %' },
        { name: 'omega-3 fats', value: '0.36 %' },
        { name: 'omega-6 fats', value: '2.7 %' }
    ],

    feedingTitle: `Please note:
                    depending on age, temperament, and activity,
                    your pet may need more or less food. Please make sure that fresh drinking water is always available for your pet.
                    For dogs weighing above 25kg, we recommend Eukanuba Thriving Mature Large Breed Chicken.
                    In order to make the switch to Eukanuba easier for your dog, best would be to make the transition gradually, 
                    in 4 days. We recommend feeding your dog twice a day. 
                    You should divide the total recommended feeding amount by the number of times you feed your pet per day, 
                    depending on your dog's age, activity and temperament these amount can vary. Please make sure to always provide plenty of fresh water for your dog.`,

    feeding: [
        { kilo: '8kg', grams: '115 - 125g' },
        { kilo: '10kg', grams: '130 - 145g' },
        { kilo: '20kg', grams: '210 - 230g' },
        { kilo: '30kg', grams: '275 - 305g' },
    ]
}