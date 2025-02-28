//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/royal_canin_size/mini/13425?activeVariant=13425.27

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Royal Canin Mini Adult.webp'
import pic2 from './Royal Canin Mini Adult1.webp'
import pic3 from './Royal Canin Mini Adult2.webp'
import pic4 from './Royal Canin Mini Adult3.webp'
import pic5 from './Royal Canin Mini Adult4.webp'
import pic6 from './Royal Canin Mini Adult5.webp'
import pic7 from './Royal Canin Mini Adult6.webp'


export const miniAdult = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Mini Adult',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6, pic7],

    title: `Wholesome dry food for small breed adult dogs (up to 10kg), 
            with highly-digestible ingredients and a tailored energy content, 
            a source of vitamin D and antioxidants, with a small kibble size.`,

    choiceItem: [
        {
            package: "2kg",
            price: 13.29
        },
        {
            package: "4kg",
            price: 23.59
        },
        {
            package: "8kg",
            price: 42.89
        }
    ],

    description: [
        `Royal Canin Mini Adult is a specially developed dry dog food for small dogs. 
                This food is perfectly tailored to the needs of small breed adult dogs and offers balanced nutrition to help your dog stay in top form. 
                Thanks to the customised kibble size, it is also ideal for small jaws.`,
        `This Royal Canin Mini Adult is a complete food made with highly-digestible ingredients. 
                These help to promote the best possible absorption of nutrients and meet your dog's high energy requirements without compromising weight. 
                It also serves as a source of vitamin D, which contributes to the maintenance of normal bones.`,
    ],

    descriptionList: [
        `Balanced dry food for small breed adult dogs up to 10kg from 10 months of age`,
        `The special MINI recipe in the Royal Size Health Nutrition range has been tailored to the specific needs of small dog breeds.`,
        `The crunchy kibble is not only particularly tasty, it is also ideally sized to fit the jaws of small dogs.`,
        `The nutrient content is specially tailored to the needs of small dogs and supports the maintenance of ideal weight.`,
        `Highly-digestible: promotes optimum nutrient absorption`,
        `Premium quality: strictly controlled production`,
        `Highly-digestible: promotes optimum nutrient absorption`,
        `Can also be served together with Royal Canin Mini Adult wet food. `,
        `Mixed feeding offers your dog a balanced ratio of flavours and nutrients.`,
    ],

    ingredients: [
        {
            ingredients: `Wheat flour, dried poultry protein, maize meal, animal fat, 
                hydrolysed animal protein, dried bovine- and porcine proteins, barley, maize, 
                maize gluten, wheat, minerals, beet pulp, soya oil, yeast products, fructo-oligosaccharides, fish oil, Schizochytrium sp. algae oil.`,

            additives: `Nutritional additives:
                Vitamin A (15,800 IU), vitamin D3 (1000 IU), iron (36mg), iodine (3.6mg), copper (11mg), manganese (47mg), zinc (131mg), selenium (0.09mg).
                Technological additives:
                Preservatives, antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '27.0 %' },
        { name: 'fat', value: '16.0 %' },
        { name: 'fibre', value: '1.4 %' },
        { name: 'ash', value: '6.8 %' }
    ],

    feedingTitle: `Royal Canin Mini Adult is a complete food for dogs. Clean and fresh drinking water should always be available.`,

    feeding: false
}