//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/wolf_of_wilderness/wow_explore_dry_dog_food/1086474?activeVariant=1086474.1

import { generatorID } from "@/Hooks/idGenerator";
import frontPic from './Explore The Endless Terrain - Mobility.webp';
import pic2 from './Explore The Endless Terrain - Mobility1.webp';
import pic3 from './Explore The Endless Terrain - Mobility2.webp';
import pic4 from './Explore The Endless Terrain - Mobility4.webp';
import pic5 from './Explore The Endless Terrain - Mobility5.webp';
import pic6 from './Explore The Endless Terrain - Mobility6.webp';


export const exploreTheEndless = {
    id: generatorID(),

    inStock: true,

    name: 'Wolf of Wilderness "Explore The Endless Terrain" - Mobility',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6],

    title: `Specialised nutrition dry dog food with cartilage building blocks glucosamine & chondroitin sulphate for strong joints.
           Grain-free, with lots of fresh meat, vitamin C, wild berries, herbs and roots.`,

    choiceItem: [
        {
            package: "5kg",
            price: 34.99
        },
        {
            package: "12kg",
            price: 58.49
        }
    ],

    description: [
        `Wolf of Wilderness "Explore the Endless Terrain" is a species-appropriate,
            complete dry dog food for adult dogs of all breeds and sizes. 
            It is based on the grain-free diet of the wild wolf and provides your pet with a balanced nutrient uptake. 
            It contains lots of fresh chicken and is very well accepted. 
            The kibble is enriched with the vital cartilage building blocks glucosamine and chondroitin sulphate, 
            and rounded off with wild berries, roots and wild herbs.`,
    ],

    descriptionList: [
        `Inspired by the feeding habits of the wild wolf: suitable for dogs of all breeds and sizes`,
        `Supports healthy joints: with cartilage building blocks glucosamine and chondroitin sulphate, as well as essential fatty acids and vitamin C`,
        `High quality protein: min. 40% fresh chicken muscle meat and other valuable proteins`,
        `100% grain-free: also suitable for dogs with grain sensitivities`,
        `Species-appropriate & natural: no artificial preservatives, colour or taste enhancers`,
        `Enriched with wild berries, roots and wild herbs`,
        `Complete dry food for adult dogs`,
        `Sustainable premium quality: produced in Germany in a Co2-neutral family business, the packaging is recyclable*`,
        `Certified as 92% recyclable, Cyclos Institute Germany. Please refer to your local recycling guidelines.`,
    ],

    ingredients: [
        {
            ingredients: `Fresh chicken (40%), poultry protein (22.4%, partly dried and hydrolysed), 
                    potato flakes, potato starch, dried beet pulp, lignocellulose, linseed, poultry fat (1.8%), 
                    brewers’ yeast (dried), apple pomace, salmon oil (0.4%), sunflower oil, seaweed meal (rich in DHA), 
                    yeast cell walls (dried, = 0.2% beta-glucans and mannan oligosaccharides), sodium chloride, 
                    chicory inulin (0.1%), wild berries (0.2%, currant, aronia berry), 
                    glucosamine from animal tissue (0.06%), chondroitin sulphate (0.03%), 
                    wild herbs (0.2%, common yarrow, dandelion root, camomile, stinging nettle leaf, ribwort, Saint John’s wort), 
                    extracts from grape pips and hops (0.04%, rich in flavonoids and polyphenols)`,

            additives: `Nutritional additives: Vitamin A 12,000 IU, vitamin D3 1,500 IU, 
                    vitamin E 250mg, vitamin C 300mg, vitamin B1 12mg, vitamin B2 12mg, vitamin B6 8mg, 
                    vitamin B12 (cyanocobalamin) 180mcg, niacin 35mg, calcium D-pantothenate 35mg, 
                    folic acid 1.2mg, biotin 300mcg, choline chloride 2,500mg, copper (copper(II) sulphate pentahydrate) 12.5mg, 
                    zinc (zinc sulphate monohydrate) 100mg, zinc (zinc chelate of glycine hydrate (solid)) 60mg, 
                    iron (iron(II) sulphate monohydrate) 200mg, manganese (manganous sulphate monohydrate) 25mg, 
                    iodine (calcium iodate anhydrous) 2.3mg, selenium (sodium selenite) 0.35mg`
        },

    ],

    constituents: [
        { name: 'protein', value: '29.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '5.0 %' },
        { name: 'ash', value: '7.0 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '0.9 %' },
        { name: 'omega-3 fats', value: '1.2 %' },
        { name: 'omega-6 fats', value: '3.2 %' },
    ],

    feedingTitle: `Wolf of Wilderness dry food is a complete food for adult dogs.
            This feeding recommendation is intended only as a guideline for a balanced, species-appropriate diet for your dog.
            It has been calculated based on the latest scientific knowledge. 
            The actual feeding amounts will depend on your pet's individual needs, age, 
            breed, activity levels and other circumstances. Monitor your pet's weight and adjust feeding amounts as required.<br/>
            It is generally fed as dry food. Divide the recommended daily amount into two meals if possible (mornings and evenings). 
            Fresh water should be provided at all times.`,

    feeding: [
        { kilo: '3kg', grams: '60 - 85g' },
        { kilo: '10kg', grams: '90 - 120g' },
        { kilo: '20kg', grams: '250 - 345g' },
        { kilo: '30kg', grams: '340 - 465g' },
        { kilo: '50kg', grams: '500 - 685g' },
        { kilo: '80kg', grams: '710 - 975g' },
    ]
}