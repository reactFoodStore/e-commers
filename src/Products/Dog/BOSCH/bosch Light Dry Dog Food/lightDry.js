// https://www.zooplus.co.uk/shop/dogs/dry_dog_food/bosch/bosch_sensitive_light/14607?activeVariant=14607.4
import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './frontPic.webp';
import pic2 from './pic2.webp'


export const lightDry = {
    id: generatorID(),

    inStock: true,

    name: 'bosch Light Dry Dog Food',

    img: frontPic,

    pictures: [frontPic, pic2],

    title: `Wheat-free dry dog food with a reduced energy content, ideal for overweight dogs.`,

    choiceItem: [
        {
            package: '12.5kg',
            price: 31.99
        },
        {
            package: "Economy Pack: 2 x 12.5kg",
            price: 61.09
        }
    ],

    description: [
            `bosch Light Dry Dog Food is the perfect wheat-free diet for adult dogs with a tendency to be overweight. 
            It has a reduced energy content (only 6% fat), combined with an high level of dietary fibre (7% raw fibre). 
            The special immune complex contains mannans and beta glucans to help stabilise your dog's gut flora and strengthen their immune system.`,
            `Adult dogs that struggle to maintain a healthy weight require a specialist diet with a reduced energy content, 
            but that nevertheless boasts optimal levels of vitamins, minerals and 
            trace elements to ensure their nutritional needs are met. bosch Light complete dog food is made from specially selected ingredients,
            which are carefully processed to preserve their delicious taste. For extra peace of mind, 
            the products of animal origin are sourced exclusively from animals fit for human consumption.`,
            `A mixture of naturally-occurring tocopherols have been added to bosch dog food to help conserve the delicate yet essential vitamins and fatty acids. 
            You can rest assured that with bosch quality dog foods, you will always be able to find the right nutrition for your dog’s needs.`
    ],

    descriptionList: [
        `High-quality complete dry food for adult dogs with a tendency to gain weight`,
        `Reduced energy levels: significantly reduced fat content (only 6%) for effective weight control`,
        `Vital dietary fibre: 6.5% raw fibre helps your dog to feel fuller faster`,
        `Wheat-free: completely free from wheat and wheat middlings`,
        `Moderate protein content (21%): your dog's daily energy requirements can be met by only a relatively small feeding amount`,
        `Added immune complex with ß-glucans and mannans: stabilises your dog's gut flora, strengthens the immune system, improves their resistance to stress and promotes general wellbeing`,
        `Green-lipped mussel extract: naturally rich in chondroitin and glucosamine to support joint repair, as well as the development and maintenance of healthy joint cartilage`,
        `Chicory: source of inulin, which can have a prebiotic effect and helps to prevent the spread of pathological bacteria in the gut, thereby supporting good bacteria and contributing to a balanced gut flora`,
        `Organic zinc compounds (zinc chelate): helps improve the body's ability to utilise zinc, which is important for supple skin and a glossy coat`,
        `Balanced fatty acid profile: essential for the health of your dog's natural immune system, as well as to support vitality, supple skin and a smooth coat`,
        `Balanced ratio of different soluble dietary fibres: promotes healthy gut flora and balanced digestion`,
        `Selected raw ingredients are carefully prepared using a modern manufacturing process to help guarantee digestibility and well-formed stools`,
        `Vitamin E and the trace element selenium: vital antioxidants that protect the body's cells from metabolic waste products`
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein (18%), rice, barley, corn, millet, dried beet pulp (desugared), cellulose, protein hydrolysate, 
            fish meal, poultry fat, dried peas, peas, fish oil, dried yeast (incl. 0.1% mannan oligosaccharides, 0.06% β-glucans), 
            potassium chloride, sodium chloride, green-lipped mussel extract (0.1%), dried chicory.`,

            additives: `Vitamin A (12,000 IU), vitamin D3 (1,200 IU), vitamin B1 (10mg), vitamin B2 (10mg), 
            vitamin B6 (6mg), vitamin B12 (30mcg), biotin (250mcg), pantothenic acid (20mg), niacin (40mg), 
            folic acid (2mg), vitamin C (70mg), choline chloride (1,650mg), vitamin E (70mg), L-carnitine (200mg), 
            zinc [as zinc chelate of amino acids, hydrate] (45mg), copper [as copper (II) sulphate, pentahydrate] (10mg),
            iodine [as calcium iodate, anhydrous] (2mg), selenium [as sodium selenite] (0.2mg), zinc [as zinc oxide] (70mg), iron (130mg).`
        },

    ],

    constituents: [
        ['protein', '20 %'],
        ['fat', '6.0 %'],
        ['fibre', '7.0 %'],
        ['ash', '5.5 %'],
        ['calcium', '0.9 %'],
        ['phosphorus', '0.75 %'],
        ['magnesium', '0.1 %'],
        ['potassium', '0.6 %'],
        ['sodium', '0.2 %'],
       
    ],

    feedingTitle: `Please note that these are guidelines only. Actual feeding amounts depend on your pet's age, breed, activity levels and other circumstances. 
    Monitor your pet's weight and adjust feeding amounts as required. Switch to a new food slowly over 3-5 days. 
    Fresh water should be provided at all times.`,

    feeding: [
        ['10kg', '150g'],
        ['15kg', '200g'],
        ['20kg', '250g'],
        ['25kg', '295g'],
        ['30kg', '340g'],
        ['35kg', '380g'],
        ['40kg', '420g'],
        ['50kg', '500g'],
        ['60kg', '570g'],
        ['70kg', '640g'],
    ]
}
