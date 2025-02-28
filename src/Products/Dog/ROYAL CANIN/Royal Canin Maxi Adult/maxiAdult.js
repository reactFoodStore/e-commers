//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/royal_canin_size/maxi/13416?activeVariant=13416.29

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './royal canin.webp'
import pic2 from './royal canin 1.webp'
import pic3 from './royal canin 2.webp'
import pic4 from './royal canin 3.webp'
import pic5 from './royal canin 4.webp'
import pic6 from './royal canin 5.webp'
import pic7 from './royal canin 6.webp'


export const maxiAdult = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Maxi Adult',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6, pic7],

    title: `Balanced dry food for large breed adult dogs, designed to promote optimum digestion, 
           a source of glucosamine and chondroitin, enriched with vitamin D and antioxidants, with a tailored kibble size`,

    choiceItem: [
        {
            package: "4kg",
            price: 21.79
        },
        {
            package: "10kg",
            price: 39.29
        },
        {
            package: "15kg",
            price: 54.99
        },
        {
            package: "15kg + 3kg free!",
            price: 54.99,
        },

    ],

    description: [
        `Royal Canin Maxi Adult is optimised to meet the needs of large breed adult dogs and offers a balanced diet. 
            The food provides your pet with highly-digestible proteins and fibre that promote normal digestive function. 
            It also serves as a source of valuable vitamins and minerals that contribute to your pet's overall vitality. `,
        `The tailored kibble size of Royal Canin Maxi Adult Poultry, 
            Beef and Pork ensures that your dog chews the food properly and thus reduces the risk of gobbling. 
            The dog food is also enriched with antioxidants, which help to support the body's own defences.`,
    ],

    descriptionList: [
        `Holistic dry food developed for large breed adult dogs (26 to 44kg) from 15 months of age.`,
        `Tailor-made for large dogs.`,
        `Good acceptance: particularly flavourful and aromatic.`,
        `Premium quality: strictly controlled production.`,
        `Highly-digestible proteins and a balanced supply of fibres support digestion.`,
        `Mixed feeding offers your dog a balanced ratio of flavours and nutrients.`,
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein, wheat flour, maize, animal fat, wheat, hydrolysed animal proteins,
                        maize meal, maize gluten, dried bovine- and porcine proteins, barley, beet pulp, minerals, soya oil, 
                        yeast products, fish oil, Schizochytrium sp. algae oil, 
                        glucosamine from fermentation, hydrolysed cartilage [source of chondroitin].`,

            additives: `Nutritional additives:
                        Vitamin A (15,800 IU), vitamin D3 (1000 IU), iron (32mg), iodine (3.2mg), copper (10mg), manganese (42mg), zinc (129mg), selenium (0.05mg).
                        Technological additives:
                        Clinoptilolite of sedimentary origin (10g), preservatives, antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '26.0 %' },
        { name: 'fat', value: '17.0 %' },
        { name: 'fibre', value: '1.6 %' },
        { name: 'ash', value: '7.6 %' },
    ],

    feedingTitle: `Clean and fresh drinking water should always be available.`,

    feeding: false
}