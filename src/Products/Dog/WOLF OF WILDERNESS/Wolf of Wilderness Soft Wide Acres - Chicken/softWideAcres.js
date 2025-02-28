//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/wolf_of_wilderness/semi_moist/683844?activeVariant=683844.2

import { generatorID } from "@/Hooks/idGenerator";
import frontPic from './Soft Wide Acres - Chicken.webp';
import pic2 from './Soft Wide Acres - Chicken1.webp';
import pic3 from './Soft Wide Acres - Chicken2.webp';
import pic4 from './Soft Wide Acres - Chicken3.webp';
import pic5 from './Soft Wide Acres - Chicken4.webp';


export const softWideAcres = {
    id: generatorID(),

    inStock: true,

    name: "Wolf of Wilderness Soft Wide Acres - Chicken",

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4, pic5],

    title: `Grain-free, with sweet potato and chicken, this semi-moist dog food has 1 source of animal protein,
             with herbs and berries. Made with natural meat juices for softer kibble.`,

    choiceItem: [
        {
            package: "12kg",
            price: 58.49
        },
        {
            package: "Economy Pack: 2 x 12kg",
            price: 112.99
        }
    ],

    description: [
        `Wolf of Wilderness offers species-appropriate dry dog food based on the natural nutrition of wolves in the wild.
          In addition to fresh meat, the grain-free formulas contain wild berries, roots and wild herbs. Wolf of Wilderness – wild and free!`,
    ],

    descriptionList: [
        `Based on the natural diet of wolves living in the wild: for dogs of all breeds and sizes`,
        `100% grain-free recipe: also suitable for dogs suffering from a cereal intolerance`,
        `High-quality protein: at least 40% fresh chicken muscle meat `,
        `Species-appropriate and natural: without added artificial preservatives, colourants or flavourings`,
        `Wild and free: refined with wild berries, roots and wild herbs`,
        `Sustainable premium quality: this pet food is made at a family-run business in Germany (Co2 neutral)`,
    ],

    ingredients: [
        {
            ingredients: `Wolf of Wilderness Soft (semi-moist) food is a complete food for adult dogs of all breeds and sizes.
                              Fresh chicken (41%), sweet potato (dried, 19%), poultry protein (dried), potato (dried),
                               protein hydrolysate, peas, chicken liver, salmon oil, poultry fat, forrest berries (dried, 
                               total 0.3%: lingon berries, blueberries, elderberries), herbs (dried, total 0.2%: stinging nettle, 
                               blackberry leaves, common yarrow, fennel, caraway, chamomile, mistletoe leaves, gentian root, centaury), 
                               yeast (0.15% mannan oligosaccharides, 0.05% beta-glucans), sunflower oil, safflower oil, chicory (dried, source of inulin)`,

            additives: `Vitamin A 15,000 IU, vitamin D3 1,200 IU, vitamin E (all-rac-alpha-tocopheryl acetate) 150mg,
             vitamin C 100mg, vitamin B1 13mg, vitamin B2 (riboflavin) 12.5mg, vitamin B6 (pyridoxine hydrochloride) 8.5mg, 
             vitamin B12 160mcg, niacin 53mg, calcium D-pantothenate 31mg, biotin 690mcg, choline chloride 2,300mg, 
             copper (as cupric sulphate, pentahydrate) 10mg, zinc (as zinc oxide) 90mg, zinc (as zinc chelate of amino acids hydrate) 45mg, 
             iodine (as calcium iodate anhydrous) 2mg, selenium (as sodium selenite) 0.2mg`
        },

    ],

    constituents: [
        { name: 'protein', value: '27.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '2.0 %' },
        { name: 'ash', value: '7.2 %' },
        { name: 'calcium', value: '1.1 %' },
        { name: 'phosphorus', value: '0.8 %' },
        { name: 'moisture', value: '18.0 %' }
    ],

    feedingTitle: `Wolf of Wilderness dry food is a complete food for adult dogs.
                It is generally fed as dry food. Fresh water should be provided at all times.
                Please note that the recommended food amounts are guidelines per day. The actual feeding amounts will depend on your pet's age, breed, 
                activity levels and other circumstances. Monitor your pet's weight and adjust feeding amounts as required. 
                Divide the recommended daily amount into two meals if possible (mornings and evenings).`,

    feeding: [
        { kilo: '3kg', grams: '65 - 85g' },
        { kilo: '10kg', grams: '155 - 215g' },
        { kilo: '20kg', grams: '265 - 360g' },
        { kilo: '30kg', grams: '360 - 490g' },
        { kilo: '50kg', grams: '525 - 720g' },
        { kilo: '80kg', grams: '745 - 1020g' },
    ]
}