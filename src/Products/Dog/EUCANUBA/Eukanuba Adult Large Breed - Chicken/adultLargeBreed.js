//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/eukanuba_adult_large/13459?activeVariant=13459.25

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './frontPic.webp'
import pic2 from './pic2.webp'
import pic3 from './pic3.webp'
import pic4 from './pic4.webp'

export const adultLargeBreed = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Adult Large Breed - Chicken',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4],

    title: `Dry food for large and extra large dog breeds, with a protein-rich recipe made with fresh chicken and calcium for bones and joints,
     a source of antioxidants, omega fatty acids and L-carnitine.`,

    choiceItem: [
        {
            package: '15kg',
            price: 39.99
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 78.39
        }
    ],

    description: [
        `Large breed adult dogs not only have large appetites but also have high needs that can be met by their nutrition. 
            Eukanuba Adult Large Breed - Chicken is ideal as a complete food for large and extra-large breed adult dogs,
             with a recipe tailored to the unique nutritional needs of such breeds.`,
        `This Eukanuba Adult Large Breed - Chicken dry dog food is specially designed to support your dog's locomotor system,
             which is under a lot of pressure in larger breeds. It contains fresh chicken as a high-quality source of protein, 
             an essential component in helping to maintain lean muscle, and calcium to support bones and joints. 
             Eukanuba Adult Large Breed - Chicken has specially-shaped kibble that promotes dental cleaning.`,
    ],

    descriptionList: [
        `Balanced dry food for large breed adult dogs (18 months - 6 years) and extra large breed dogs (2-5 years)`,
        `100% balanced and complete: all-round recipe tailored to meet the nutritional needs of large breeds (25-40kg) and extra large breeds (>40kg)`,
        `With fresh chicken: high-quality source of protein that is vital in maintaining muscle mass`,
        `Supports natural digestion: contains prebiotics (FOS) and beet pulp`,
        `Beneficial fatty acids: natural sources of omega-3 and omega-6 fatty acids, key in keeping skin and coat healthy`,
        `Contains calcium: essential in maintaining healthy bones and joints`,
        `With vitamins C & E: antioxidants to support the immune system`,
        `Special DentaDefense care system: kibble has a special hexagonal shape that promotes teeth cleaning`,
        `Source of L-carnitine and glucosamine`,
        `No artificial colours or flavourings`,
        `In a resealable pouch`,
    ],

    ingredients: [
        {
            ingredients: `Fresh chicken (18%), dried chicken and turkey (18% including 11% chicken, a natural source of glucosamine, chondroitin sulphate and taurine), 
            maize, wheat, oats, barley, millet, poultry fat, dried sugar beet pulp (2.5%), 
            chicken sauce, polenta, minerals (including 0.34% sodium hexametaphosphate), 
            fish meal (a natural source of omega-3 fatty acids), dried whole egg, 
            fructooligosaccharides (0.25%, a natural prebiotic), dried brewer's yeast (a natural source of B-vitamins and selenium), glucosamine (0.04%, from animal tissue).`,

            additives: `Vitamin A (47,360 IU), vitamin C (59mg), vitamin D3 (1571 IU), vitamin E (263mg), beta-carotene (5.2mg), 
            L-carnitine (50mg), copper (8mg), iodine (1mg), manganese (3.6mg), zinc (89mg), selenium (0.07mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '24.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '2.1 %' },
        { name: 'ash', value: '6.3 %' },
        { name: 'calcium', value: '1.25 %' },
        { name: 'phosphorus', value: '1.04 %' },
        { name: 'omega-3 fats', value: '0.35 %' },
        { name: 'omega-6 fats', value: '2.9 %' }
    ],

    feedingTitle: `The recommended feeding amounts are merely guidelines and should be adapted depending on your dog's individual needs in order to maintain an ideal bodyweight.
                    In order to make the switch to Eukanuba Large Breed easier for your dog, best would be to make the transition gradually, in 4 days. We recommend feeding your dog 2 times a day. 
                    You should divide the total recommended feeding amount by the number of times you feed your pet per day, depending on your dog's age, activity and temperament these amount can vary. Please make sure to always provide plenty of fresh water for your dog.`,

    feeding: [
        { kilo: '20kg', grams: '205 - 230g' },
        { kilo: '30kg', grams: '270 - 300g' },
        { kilo: '40kg', grams: '330 - 365g' },
        { kilo: '50kg', grams: '380 - 425g' },
        { kilo: '70kg', grams: '475 - 530g' },
    ]
}