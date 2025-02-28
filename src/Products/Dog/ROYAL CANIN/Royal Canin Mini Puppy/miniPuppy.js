//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/royal_canin_size/mini/13425?activeVariant=13425.27

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Royal Canin Mini Puppy.webp'
import pic2 from './Royal Canin Mini Puppy1.webp'
import pic3 from './Royal Canin Mini Puppy3.webp'
import pic4 from './Royal Canin Mini Puppy5.webp'
import pic5 from './Royal Canin Mini Puppy8.webp'
import pic6 from './Royal Canin Mini Puppy9.webp'
import pic7 from './Royal Canin Mini Puppy10.webp'


export const miniPuppy = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Mini Puppy',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6, pic7],

    title: `A delicious dry food for small breed puppies and young dogs weighing up to 10kg, 
           aged 2-10 months old, supporting healthy growth, a strong immune system and maximum digestive function`,

    choiceItem: [
        {
            package: "2kg",
            price: 13.89
        },
        {
            package: "4kg",
            price: 23.89
        },
        {
            package: "8kg",
            price: 44.99
        }
    ],

    description: [
        `To ensure your puppy benefits fully from the early growth phases, 
            it needs optimum support for its immune system, which develops during this stage. 
            Royal Canin Mini Puppy contains a nutrient complex with essential vitamins E and C. 
            This can help promote a strong immune system and natural immunity.`,
        `The high energy content of this Royal Canin Mini Puppy is tailored to the fast yet intensive growth phase of small breed puppies, 
            allowing for the increased energy need. The calorie content is tailored to help reduce the risk of excessively rapid weight gain.`,
    ],

    descriptionList: [
        `Balanced dry food for small breed puppies up to 10kg`,
        `For feeding between the ages of 2 to 10 months`,
        `Omega-3 fatty acids: to promote healthy brain development`,
        `Optimum nutrient content: specially tailored kibble size, shape and structure that is ideal for small jaws and eases chewing`,
        `Tailored calories: for moderate muscle and bone development`,
        `Maximum digestive security: highly-digestible L.I.P. proteins, fructo-oligosaccharides and fish oil for efficient use of nutrients`,
        `Supports the immune system: vitamin C and E for strong immunity`,
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein, rice, animal fat, 
                wheat gluten meal*, maize, dried beet pulp, maize feed meal, hydrolysed animal protein, maize gluten meal, 
                minerals, soya oil, fish oil, fructo-oligosaccharides, hydrolysed yeast 
                [source of mannan-oligosaccharides and beta-glucan] (0.3%), algae oil Schizochytrium sp. 
                [source of DHA], juice from Yucca schidigera, marigold meal.
                *L.I.P.: selected protein of high digestibility.`,

            additives: `Nutritional additives:
                Vitamin A (21,500 IU), vitamin D3 (1000 IU), vitamin E (500mg), vitamin C (400mg), iron (38mg), iodine (3.8mg), copper (12mg), manganese (50mg), zinc (128mg), selenium (0.06mg).
                Technological additives:
                Clinoptilolite from sedimentary sources (10g), preservatives, antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '31.0 %' },
        { name: 'fat', value: '20.0 %' },
        { name: 'fibre', value: '1.4 %' },
        { name: 'ash', value: '8.0 %' },
        { name: 'omega-3 fats', value: '0,17 %' }
    ],

    feedingTitle: `Royal Canin Mini Puppy is a complete food for growing dogs. Mixed feeding with wet food pouches: `,

    feeding: false
}