//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/eukanuba_special_care/35986?activeVariant=35986.15

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Eukanuba Daily Care Adult Sensitive Digestion.webp'
import pic2 from './Eukanuba Daily Care Adult Sensitive Digestion1.webp'


export const dailyCareAdult = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Daily Care Adult Sensitive Digestion',

    img: frontPic,

    pictures: [frontPic, pic2],

    title: `Dry food for adult dogs suffering with sensitive stomachs, ideal for all breeds and offering omega fatty acids, 
            prebiotics, calcium and high-quality protein, with DentaDefense kibble for dental care`,

    choiceItem: [
        {
            package: "12kg",
            price: 40.49
        },
        {
            package: "Economy Pack: 2 x 12kg",
            price: 79.39
        }
    ],

    description: [
        `Easy to digest, complete and full of flavour, 
            this Eukanuba Daily Care Adult Sensitive Digestion is a balanced dry food for adult dogs over 1 year old. 
            It is ideal for all breeds and is particularly digestible, making it ideal for those with sensitive stomachs.`,
        `This Eukanuba Daily Care Adult Sensitive Digestion dry dog food contains highly digestible, top-quality protein, 
            as well as rice as a source of carbohydrates. It contains a mix of fibres and prebiotics that help to support digestive function. 
            Eukanuba Daily Care Adult Sensitive Digestion also contains omega-3 and -6 fatty acids from natural sources, 
            helping to keep skin healthy and coat glossy.`,
    ],

    descriptionList: [
        `High-quality dry food for adult dogs over 1 year old`,
        `Suitable for all breeds`,
        `Ideal for dogs with sensitive stomachs`,
        `Rich in chicken: highly-digestible source of premium animal protein`,
        `With rice: easy to digest source of carbohydrates`,
        `Supports digestion: mix of prebiotics (FOS, MOS), butyrate and beet pulp to support digestive function`,
        `For daily feeding: 100% complete and balanced, ideal as a complete food`,
        `With beneficial omega fatty acids: contains natural sources of omega-3 and omega-6, to help keep skin healthy and coat glossy`,
        `Contains calcium: essential in maintaining bone health`,
        `DentaDefense system: special hexagonal kibble shape helps to clean your dog's teeth`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (21% including, 13% chicken), rice (21%), maize, millet, pork fat, 
                fresh chicken (4%), dried sugar beet pulp (3.3%), minerals (including sodium hexametaphosphate 0.38% ), 
                fish meal, chicken sauce, dried whole egg, fructooligosaccharides (0.4%), 
                mannan oligosaccharides (0.14%), dried brewer's yeast, microencapsulated sodium butyrate (0.1%), flaxseed. `,

            additives: `Nutritional physiological additives:<br/>
                            Vitamin A (47,877 IU), vitamin D3 (1,589 IU), vitamin E (266mg), beta carotene (5.2mg), 
                            copper [copper(II) amino acid chelate hydrate] ( 11mg), iodine [calcium iodate, anhydrous] (2.3mg), 
                            iron [ferrous amino acid chelate hydrate] (61mg), manganese [amino acid manganese chelate, hydrate] (35mg), 
                            zinc [amino acid zinc chelate, hydrate] (101mg), selenium [sodium selenite] (0.09mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '22.5 %' },
        { name: 'fat', value: '12.5 %' },
        { name: 'fibre', value: '1.6 %' },
        { name: 'ash', value: '7.6 %' },
        { name: 'calcium', value: '1.4 %' },
        { name: 'phosphorus', value: '1.1 %' },
        { name: 'omega-3 fats', value: '0.23 %' },
        { name: 'omega-6 fats', value: '2.2 %' }
    ],

    feedingTitle: `Ensure fresh drinking water is always available.`,

    feeding: [
        { kilo: '5kg', grams: '85 - 90g' },
        { kilo: '10kg', grams: '130 - 145g' },
        { kilo: '20kg', grams: '210 - 230g' },
        { kilo: '30kg', grams: '275 - 305g' },
        { kilo: '40kg', grams: '335 - 370g' },
    ]
}