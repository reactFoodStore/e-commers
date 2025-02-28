//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/wolf_of_wilderness/dry/962202?activeVariant=962202.2

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Beef & Rabbit.webp'
import pic2 from './Beef & Rabbit1.webp'
import pic3 from './Beef & Rabbit2.webp'
import pic4 from './Beef & Rabbit3.webp'
import pic5 from './Beef & Rabbit4.webp'
import pic6 from './Beef & Rabbit5.webp'
import pic7 from './Beef & Rabbit6.webp'

export const adultRuby = {
    id: generatorID(),

    inStock: true,

    name: 'Wolf of Wilderness Adult "Ruby Midnight" – Beef & Rabbit',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6, pic7],

    title: `Grain-free complete dry dog food made with red meat protein - fresh pork with beef and rabbit.
            This kibble is species-appropriate with no artificial additives. Suitable for dogs with grain intolerance`,

    choiceItem: [
        {
            package: "5kg",
            price: 28.99
        },
        {
            package: "12kg",
            price: 52.99
        }
    ],

    description: [
        `Wolf of Wilderness Ruby Midnight is a complete dry dog food, 
            inspired by the wolf's natural diet of prey meat. It is completely grain-free and species-appropriate.
            It is made with lots of fresh meat and rounded off with mixed berries,
            roots and herbs to provide your dog with a delicious, protein-packed meal.`,
    ],

    descriptionList: [
        `100% grain-free recipe: suitable for dogs with grain intolerance`,
        `Complete dry food for adult dogs`,
        `High-quality protein: min. 40% fresh pork muscle meat and valuable beef and rabbit protein`,
        `Species-appropriate & natural: No artificial preservatives, colours or aromas`,
        `Enriched with fruits of the forest (mixed berries), wild herbs and roots`,
        `Responsible premium quality: produced by a German family business; with recyclable packaging*`,
    ],

    ingredients: [
        {
            ingredients: `Fresh pork (40%), beef greaves (12%, dried), potato flakes, peas, potato starch, beef fat,
                    rabbit protein (4%, dried), dried beet pulp, poultry protein hydrolysate, lignocellulose, monocalcium phosphate, 
                    calcium carbonate, salmon oil, linseed, sodium chloride, sunflower oil, wild berries (0.3%, dried: cranberries,
                    currants, aronia berries), herbs (0.2%, dried: mugwort, St. John's wort, nettle leaves, chamomile, yarrow, 
                    coltsfoot, dandelion root), yeast cell walls (0.2%, dried: beta-glucans and mannan-oligosaccharides), apple (dried), chicory inulin (0.1%)`,

            additives: `Nutritional additives: Vitamin A 12,000 IU, vitamin D3 1,500 IU, vitamin E 250 IU, 
                    vitamin C 100mg, vitamin B1 12mg, vitamin B2 (riboflavin) 12mg, vitamin B6 8mg, 
                    vitamin B12 (cyanocobalamin) 180mcg, niacin 35mg, calcium D-pantothenate 35mg, 
                    folic acid 1.2mg, biotin 300mcg, choline chloride 2,500mg, copper (copper(II) sulphate pentahydrate) 12.5mg,
                    zinc (zinc sulphate monohydrate) 80mg, zinc (zinc chelate of glycine hydrate (solid)) 60mg, 
                    iron (iron(II) sulphate monohydrate) 200mg, manganese (manganous sulphate monohydrate) 25mg, 
                    iodine (calcium iodate anhydrous) 2.3mg, selenium (sodium selenite) 0.35mg<br/>
                    Technological additives: Antioxidants`
        },

    ],

    constituents: [
        { name: 'protein', value: '26.0 %' },
        { name: 'fat', value: '16.5 %' },
        { name: 'fibre', value: '3.0 %' },
        { name: 'ash', value: '8.2 %' },
        { name: 'calcium', value: '1.35 %' },
        { name: 'phosphorus', value: '0.9 %' }
    ],

    feedingTitle: `The feeding recommendation only serves as a guideline for a balanced, needs-based diet for your dog. 
            These figures have been calculated according to the latest scientific findings, 
            but it is essential to adapt them to your dog's individual needs. It is impossible for a single figure to take 
            into account all individual differences and conditions such as breed, age and size of the dog, exercise performance, 
            environmental influences (weather, summer, winter) etc.
            Wolf of Wilderness is generally fed dry. Make sure that your dog has fresh water available at all times. If possible, divide the daily amount into 2 meals (morning and evening).`,

    feeding: [
        { kilo: '3kg', grams: '55 - 80g' },
        { kilo: '10kg', grams: '140 - 190g' },
        { kilo: '20kg', grams: '235 - 320g' },
        { kilo: '30kg', grams: '320 - 435g' },
        { kilo: '50kg', grams: '470 - 640g' },
        { kilo: '80kg', grams: '665 - 910g' },
    ]
}