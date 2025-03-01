// https://www.zooplus.co.uk/shop/dogs/dry_dog_food/bosch/bosch_adult/58297?activeVariant=58297.4
import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './frontPic.webp';
import pic2 from './pic2.webp'



export const adultFishPotato = {
    id: generatorID(),

    inStock: true,

    name: 'Adult with Fish & Potato Dry Dog Food',

    img: frontPic,

    pictures: [frontPic, pic2],

    title: `Premium-quality dry dog food featuring an immune complex with ß-glucans and mannans,
            plus unsaturated fatty acids and green-lipped mussel extract.`,

    choiceItem: [
        {
            package: '15kg',
            price: 33.11
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 64.79
        }
    ],

    description: [
        `bosch Adult with Fish & Potato Dry Dog Food is the perfect wheat-free diet for adult dogs. 
        It contains high-quality fish protein, as well as mussel extract to support healthy bones and joints. 
        It also has an optimal energy and protein concentration to help prevent weight gain. 
        The special immune complex contains mannans and beta glucans to help stabilise your dog's gut flora and strengthen their immune system.`,
        `Adult dogs have a sensitive digestive system, particularly if they suffer from food intolerances. 
        This means that they require an easily digestible food with an optimal energy concentration. 
        bosch Adult Fish & Potato complete dog food is made from specially selected ingredients, which are carefully processed to preserve their delicious taste.
        For extra peace of mind, the products of animal origin are sourced exclusively from animals fit for human consumption.`,
        `A mixture of naturally-occurring tocopherols have been added to bosch dog food to help conserve the delicate yet essential vitamins and fatty acids.
        You can rest assured that with bosch quality dog foods, you will always be able to find the right nutrition for your dog’s needs.`
    ],

    descriptionList: [
        `High-quality complete dry food for adult dogs, including dogs with nutritional sensitivities`,
        `Top-quality proteins: contains poultry meat and fish (incl. 4% fish meal) as important sources of protein`,
        `Wheat-free: completely free from wheat and wheat middlings`,
        `Easy to digest: contains potato flour as an easily digestible source of carbohydrates in place of wheat`,
        `Added immune complex with ß-glucans and mannans: stabilises your dog's gut flora, strengthens the immune system, improves their resistance to stress and promotes general wellbeing`,
        `Green-lipped mussel extract: naturally rich in chondroitin and glucosamine to support joint repair, as well as the development and maintenance of healthy joint cartilage`,
        `Chicory: source of inulin, which can have a prebiotic effect and helps to prevent the spread of pathological bacteria in the gut, thereby supporting good bacteria and contributing to a balanced gut flora`,
        `Organic zinc compounds (zinc chelate): helps improve the body's ability to utilise zinc, which is important for supple skin and a glossy coat`,
        `Balanced fatty acid profile: essential for the health of your dog's natural immune system, as well as to support vitality, supple skin and a smooth coat`,
        `Balanced ratio of different soluble dietary fibres: promotes healthy gut flora and balanced digestion`,
        `Vitamin E and the trace element selenium: vital antioxidants that protect the body's cells from metabolic waste products`
    ],

    ingredients: [
        {
            ingredients: `Poultry meat meal, barley, corn, milo, rice, animal fat, fish meal (4%), potato flour (4%), dried beet pulp (desugared), 
                          protein hydrolysate, meal meal, yellow millet, dried yeast (incl. 0.1% mannan oligosaccharides, 0.06% β-glucans), peas, 
                          fish oil, sodium chloride, potassium chloride, green-lipped mussel extract (0.1%), dried chicory.`,

            additives: `Vitamin A (12,000 IU), vitamin D3 (1200 IU), vitamin E (70mg), zinc [as zinc oxide] (70mg), 
                        zinc [as zinc chelate of amino acids, hydrate] (45mg), copper [as copper(II) sulphate, pentahydrate] (10mg),
                        iodine [as calcium iodate, anhydrous] (2mg), selenium [as sodium selenite] (0.2mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '21.5 %' },
        { name: 'fat', value: '10.5 %' },
        { name: 'fibre', value: '2.5 %' },
        { name: 'ash', value: '5.5 %' },
        { name: 'calcium', value: '1.05 %' },
        { name: 'phosphorus', value: '0.85 %' },
        { name: 'magnesium', value: '0.11 %' },
        { name: 'potassium', value: '0.45 %' },
        { name: 'sodium', value: '0.3 %' },
        { name: 'omega-3 fats', value: '0.3 %' },
        { name: 'omega-6 fats', value: '1.9 %' },
    ],

    feedingTitle: `Please note that these are guidelines only. Actual feeding amounts depend on your pet's age,
                   breed, activity levels and other circumstances. 
                   Monitor your pet's weight and adjust feeding amounts as required. Fresh water should be provided at all times.`,

    feeding: [
        { kilo: '10kg', grams: '155g' },
        { kilo: '15kg', grams: '205g' },
        { kilo: '20kg', grams: '255g' },
        { kilo: '25kg', grams: '300g' },
        { kilo: '30kg', grams: '350g' },
        { kilo: '35kg', grams: '390g' },
        { kilo: '40kg', grams: '430g' },
        { kilo: '45kg', grams: '470g' },
        { kilo: '50kg', grams: '510g' },
        { kilo: '55kg', grams: '550g' },
        { kilo: '60kg', grams: '585g' },
    ]
}


