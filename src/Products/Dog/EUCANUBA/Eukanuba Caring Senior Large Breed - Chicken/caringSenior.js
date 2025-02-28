//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/senior/701134?activeVariant=701134.2

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Eukanuba Caring Senior Large Breed - Chicken.webp'
import pic2 from './Eukanuba Caring Senior Large Breed - Chicken1.webp'


export const caringSenior = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Caring Senior Large Breed - Chicken',

    img: frontPic,

    pictures: [frontPic, pic2],

    title: `Balanced, beneficial dry food for large senior dogs over the age of 9 years and giant breeds over the age of 8, 
    rich in fresh chicken and with a tailored recipe to support a long and active lifestyle.`,

    choiceItem: [
        {
            package: "15kg",
            price: 41.89
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 82.09
        }
    ],

    description: [
        `The unique Eukanuba Life Stage recipe has been developed by experts and vets, and is recommended by breeders, 
            offering tailored nutrition for every canine life phase. 
            This Eukanuba Caring Senior Large Breed Chicken has been specially developed to help support optimum body condition for large breeds over the 
            age of 9 years and giant breeds over the age of 8 years. It is rich in poultry meat, including 17% fresh chicken, 
            making this meal particularly tasty and offering high-quality animal protein. 
            It also contains a range of natural nutrients that help promote wellbeing and good quality of life in your dog’s later years, 
            acting as a basis for healthy ageing.`,
        `The 6-edged kibble shape of the Eukanuba Caring Senior Large Breed Chicken also helps to support clean teeth and healthy mouth, 
            with a special DentaDefense formula. Glucosamine and chondroitin help ensure joints work smoothly. 
            Together with calcium, this can help to strengthen bones and increase mobility in older dogs. 
            Eukanuba Caring Senior Large Breed Chicken also contains omega-3 and omega-6 fatty acids that help to keep skin radiant and coat glossy. 
            It is rich in valuable fibres as well as prebiotics FOS and MOS, 
            to ensure that all the key nutrients can be well absorbed, keeping the intestinal flora regulated and digestion balanced.`,
    ],

    descriptionList: [
        `Balanced dry food for large breed (25-40kg) dogs over the age of 9 years and giant breed (>40kg) dogs over the age of 8 years`,
        `Life Stage recipe: tailored recipe ideal for senior dogs`,
        `Optimum body condition: unique combination of vitalising ingredients to support healthy ageing`,
        `Developed by experts: recipe developed by nutritional experts and veterinarians, recommended by breeders`,
        `High meat content: with around 35% poultry, rich in high-quality animal protein`,
        `17% fresh chicken: easy to digest and particularly delicious`,
        `Healthy teeth and mouth: thanks to a 6-edged kibble shape and DentaDefense formula`,
        `Mobile joints: with glucosamine and chondroitin to support movement`,
        `With calcium: for strong bones`,
        `Strong immune system: antioxidants vitamins E and C can promote healthy bodily defences`,
        `Healthy skin and glossy coat: thanks to natural sources of omega-3 and -6`,
        `L-carnitine: can boost metabolism and fat burning, to help maintain an optimum bodyweight`,
        `Balanced digestion: with a specially tailored fibre mix including sugar beet pulp and prebiotics FOS and MOS, for optimum nutritional intake`,
        `Balanced mix of nutrients: ideal content of vitamins, minerals, trace elements and valuable plant extracts`,
        `Free from artificial colours and flavours, as well as GMOs`,
        `Reliably sourced: food undergoes more than 120 quality checks`,
        `Top producer: Eukanuba has been a leading researcher and developer of high-quality pet nutrition since 1969, guaranteeing use of the best ingredients`,
    ],

    ingredients: [
        {
            ingredients: `Fresh chicken (17%), dried chicken and turkey (17% including chicken 10%,
                a natural source of glucosamine, chondroitin sulfate and taurine), maize, wheat, oats, 
                maize grits, fishmeal (a natural source of omega-3 fatty acids), rice, barley, poultry fat, 
                dried beet pulp (2.5%), chicken stock, dried whole egg, minerals (including Sodium Hexametaphosphate 0.34%), 
                fructooligosaccharides (0.37%, a natural prebiotic), fish oil [a natural source of Omega 3 Fatty Acids], 
                mannanoligosaccharides [a natural prebiotic], dried brewer's yeast (a natural source of B vitamins and selenium), 
                glucosamine [from animal tissue] (0.04%), chondroitin sulfate (0.004%). `,

            additives: `Nutritional Physiological additives:
                Vitamin A (47,074 IU), vitamin C (59mg), vitamin D3 (1,562 IU), vitamin E (261mg), beta carotene (5.1mg), 
                L- carnitine (50mg) copper sulphate pentahydrate [copper] (8mg), potassium iodide [iodine] (1mg), 
                manganese sulphate monohydrate [manganese] (3.6 g), zinc oxide [zinc] (89mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '23.5 %' },
        { name: 'fat', value: '10.5 %' },
        { name: 'fibre', value: '1.8 %' },
        { name: 'ash', value: '6.0 %' },
        { name: 'calcium', value: '1.2 %' },
        { name: 'phosphorus', value: '0.99 %' },
        { name: 'omega-3 fats', value: '0.33 %' },
        { name: 'omega-6 fats', value: '2.4 %' }
    ],

    feedingTitle: `Introduce EUKANUBA into your dog's diet at the first feeding gradually over 4 day period.
                    Fresh, clean drinking water should always be made available.
                    Introduce EUKANUBA into your dog's diet at the first feeding gradually over 4 day period. Clean, 
                    fresh drinking water should be available at all times`,

    feeding: [
        { kilo: '20kg', grams: '205 - 230g' },
        { kilo: '30kg', grams: '270 - 300g' },
        { kilo: '40kg', grams: '325 - 360g' },
        { kilo: '50kg', grams: '380 - 420g' },
        { kilo: '70kg', grams: '475 - 530g' },
    ]
}