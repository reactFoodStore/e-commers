//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/wolf_of_wilderness/junior/575042?activeVariant=575042.1

import { generatorID } from "@/Hooks/idGenerator";
import frontPic from './Wolf of Wilderness Junior Wild Hills - Duck.webp';
import pic2 from './Wolf of Wilderness Junior Wild Hills - Duck1.webp';
import pic3 from './Wolf of Wilderness Junior Wild Hills - Duck2.webp';
import pic4 from './Wolf of Wilderness Junior Wild Hills - Duck3.webp';
import pic5 from './Wolf of Wilderness Junior Wild Hills - Duck4.webp';
import pic6 from './Wolf of Wilderness Junior Wild Hills - Duck5.webp';


export const juniorWildHills = {
    id: generatorID(),

    inStock: true,

    name: "Wolf of Wilderness Junior 'Wild Hills' - Duck",

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5, pic6],

    title: `Grain-free complete dry food for puppies and growing dogs, 
            this kibble with duck and lots of fresh chicken, berries, 
            roots and herbs reflects the wild wolf's natural diet. Smaller than adult kibble`,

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
        `Wolf of Wilderness is species-appropriate dog food based on the original diet of the wild wolf. 
           In addition to lots of fresh meat, the grain-free recipes contain wild berries, roots and wild herbs.`,
    ],

    descriptionList: [
        `Complete dry food for puppies and young dogs`,
        `Based on the natural diet of wolves living in the wild: for young dogs of all breeds and sizes`,
        `100% grain-free recipe: also suitable for dogs suffering from grain intolerance`,
        `High-quality protein: at least 33% fresh chicken muscle meat and high-quality duck protein`,
        `Species-appropriate and natural: without added artificial preservatives, colourants or flavourings`,
        `Wild and free: refined with wild berries, roots and wild herbs`,
        `Sustainable premium quality: this pet food is made at a family-run business and the packaging is recyclable.`,
        `Rich in protein and with an optimal Ca/P ratio to help support balanced growth`,
        `Seaweed meal is rich in DHA and helps to support brain development and vision`,
        `Rich in vitamins and nutrients to help promote general good health and agility`
    ],

    ingredients: [
        {
            ingredients: `Fresh chicken meat (33%), poultry protein (16%, partially dried and hydrolysed), 
                    potato flakes (13%), potato starch (13%), duck protein (10%, dried), dried beet pulp (de-sugared), 
                    linseed, brewer’s yeast (dried), poultry fat, sodium chloride, egg (dried), lignocellulose, potato protein, 
                    fruits of the forest (0.3%, dried: cranberries, currants, raspberries, elderberries), 
                    herbs (0.2%, dried: mugwort, St. John’s wort, nettle leaves, chamomile, common yarrow, 
                    coltsfoot, dandelion root), salmon oil, yeast extract (dried, = 0.2% beta-glucans and mannan-oligosaccharides), 
                    seaweed (dried, rich in DHA), sunflower oil, apple (dried), chicory inulin (0.1%), glucosamine (0.04%), 
                    chondroitin sulphate (0.02%)`,

            additives: `Nutrtional additives: Vitamin A 15,000 IU, vitamin D3 1600 IU, vitamin E 300 IU, 
                    vitamin C 200mg, vitamin B1 15mg, vitamin B2 (riboflavin) 15mg, vitamin B6 (pyridoxine hydrochloride) 10mg, 
                    vitamin B12 220mcg, niacin 45mg, calcium D-pantothenate 45mg, folic acid 1.4mg,
                    biotin 400mcg, choline chloride 2500mg, copper (as cupric sulphate, pentahydrate) 12.5mg, 
                    zinc (as zinc sulphate, monohydrate) 100mg, zinc (as zinc chelate of glycine hydrate, solid) 60mg, 
                    iron (as ferrous sulphate, monohydrate) 200mg, manganese (as manganous sulphate, monohydrate) 25mg, 
                    iodine (as calcium iodate, anhydrous) 2.3mg, selenium (as sodium selenite) 0.35mg`
        },

    ],

    constituents: [
        { name: 'protein', value: '30.0 %' },
        { name: 'fat', value: '15.0 %' },
        { name: 'fibre', value: '2.5 %' },
        { name: 'ash', value: '7.5 %' },
        { name: 'calcium', value: '1.2 %' },
        { name: 'phosphorus', value: '0.95 %' },
        { name: 'omega-3 fats', value: '0.72 %' },
        { name: 'omega-6 fats', value: '2.97 %' },
    ],

    feedingTitle: `Wolf of Wilderness “Wild Hills” - Junior is a complete dry food for young dogs. 
            Please note that the recommended food amounts are guidelines per day. 
            The actual feeding amount has been calculated according to the latest scientific findings, 
            will depend on your pet’s age, breed, activity levels, size and environmental factors (e.g. climate, season etc.). 
            Please adapt them to your dog's individual needs.
             Wolf of Wilderness “Wild Hills” - Junior is generally fed as a dry food. 
            It can also be moistened when you begin to wean your puppy. Fresh water should be provided at all times. 
            Divide the recommended daily amount into 3 meals per day until the 6th month, and into 2 meals per day thereafter.`,

    feeding: false
}