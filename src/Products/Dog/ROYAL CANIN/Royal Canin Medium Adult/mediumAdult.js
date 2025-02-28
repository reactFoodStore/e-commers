//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/royal_canin_size/medium/13567?activeVariant=13567.35

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Royal Canin Medium Adult.webp'
import pic2 from './Royal Canin Medium Adult1.webp'
import pic3 from './Royal Canin Medium Adult2.webp'
import pic4 from './Royal Canin Medium Adult3.webp'
import pic5 from './Royal Canin Medium Adult4.webp'
import pic6 from './Royal Canin Medium Adult5.webp'
import pic7 from './Royal Canin Medium Adult6.webp'
import pic8 from './Royal Canin Medium Adult7.webp'


export const mediumAdult = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Medium Adult',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6, pic7, pic8],

    title: `Balanced dry food for adult dogs of medium-sized breeds, provides high-quality proteins,
             highly-digestible ingredients, source of antioxidants, with a tailored kibble size.`,

    choiceItem: [
        {
            package: "4kg",
            price: 20.19
        },
        {
            package: "10kg",
            price: 39.49
        },
        {
            package: "15kg",
            price: 63.99
        }
    ],

    description: [
        `Royal Canin Medium Adult Poultry, Beef and Pork is a specially developed dry dog food for medium-sized adult dogs.
             With its nutritious and balanced recipe, it offers optimal support for your dog's everyday life.
             The customised kibble size is ideal for your medium-sized dog's jaw and encourages normal chewing.`,
        `It provides high-quality proteins that support the maintenance of muscle mass.
             It also contains a balanced combination of highly-digestible ingredients that promote the best possible absorption of nutrients.
             Antioxidants also support your pet's natural defences.`,
    ],

    descriptionList: [
        `Complete dry food for adult dogs of medium-sized breeds (11 to 25 kg) from 12 months of age`,
        `The special MEDIUM formula of the Royal Size Health Nutrition range has been tailored to the special needs of medium-sized dog breeds.`,
        `The crunchy kibble is not only particularly tasty, it is also ideally sized to fit the mouths of medium-sized dogs and encourage them to chew.`,
        `The adapted protein content contributes to the maintenance of muscle mass. A valuable mixture of vitamins C & E support the body's own defences.`,
        `Mixed feeding offers your dog a balanced ratio of flavours and nutrients. Wet food also promotes adequate hydration, while dry food supports dental and therefore oral hygiene.`,
        `Good acceptance: particularly flavourful and aromatic`,
        `Premium quality: strictly controlled production`
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein, wheat, maize meal, wheat flour, maize, hydrolysed animal proteins, 
                    animal fat, dried beef- & pork proteins, barley, maize gluten, beet pulp, minerals, soya oil, 
                    yeast products, fish oil, yeasts [source of mannan-oligosaccharides], algae oil Schizochytum sp. `,

            additives: `Nutritional additives:
                    Vitamin A (16,000 IU), vitamin D3 (1000 IU), vitamin C (120mg), vitamin E (500mg), iron (35mg), iodine (3.5mg), copper (11mg), manganese (46mg), zinc (129mg), selenium (0.09mg).
                    Technological additives:
                    Preservatives, antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '20.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '1.4 %' },
        { name: 'ash', value: '6.3 %' },
    ],

    feedingTitle: `Royal Canin Medium Adult is a complete food for dogs.`,

    feeding: false
}