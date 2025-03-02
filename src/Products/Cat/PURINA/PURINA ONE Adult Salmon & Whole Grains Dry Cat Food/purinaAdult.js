import { generatorID } from "@/Hooks/idGenerator"

export const adult = {
    id: generatorID(),

    inStock: true,

    name: 'PURINA ONE Adult Salmon & Whole Grains Dry Cat Food',

    img: 'https://i.ibb.co/k6scXDmh/PURINA-ONE-Adult-Salmon-Whole-Grains-Dry-Cat-Food1.webp',

    pictures: [
        'https://i.ibb.co/k6scXDmh/PURINA-ONE-Adult-Salmon-Whole-Grains-Dry-Cat-Food1.webp',
        'https://i.ibb.co/bMjxHBMD/PURINA-ONE-Adult-Salmon-Whole-Grains-Dry-Cat-Food2.webp',
        'https://i.ibb.co/zTB8tW38/PURINA-ONE-Adult-Salmon-Whole-Grains-Dry-Cat-Food3.webp',
        'https://i.ibb.co/nqrN6tv8/PURINA-ONE-Adult-Salmon-Whole-Grains-Dry-Cat-Food5.webp'
    ],

    title: `Innovative dry food for adult cats. With Bifensis Dual Defense, 
        scientifically proven to aid natural antibody production, healthy skin and shiny fur. 
        Also helps reduce tartar build-up by up to 40%.`,

    choiceItem: [
        {
            package: '3kg',
            price: 14.99
        },
        {
            package: "Economy Pack: 2 x 3kg",
            price: 28.49
        }
    ],

    description: [
        `PURINA ONE Adult Salmon & Whole Grains is a complete and balanced dry kibble with salmon as the main source of protein. 
            PURINA ONE has combined salmon with whole grains to ensure that your cat eats both healthy protein and good carbohydrate. 
            Salmon is also a good source of essential omega fatty acids and zinc which both help to promote a silky coat and healthy skin.`,
        `The tasty recipe also helps to boost your cat's overall wellbeing with a combination of important nutrients. 
            The Bifensis Dual Defense formula is designed to support your cat’s natural defences and was developed by PURINA's experts in
            veterinary science and pet nutrition. It gives your cat a health boost inside and out. 
            The Bifensis formula has been proven to help your cat's intestinal immune system to work harder and produce powerful antibodies. 
            The crunchy kibble can also help to reduce tartar build-up by up to 40% and the balanced mix of minerals supports a healthy urinary tract. 
            Vitamin D and other important nutrients help to ensure that your cat’s bones are strong and healthy.`,
        `PURINA ONE Adult Salmon & Whole Grains Dry Cat Food is free from artificial additives. 
            RINA ONE Adult complete dry cat food helps your cat to stay happy and healthy – today and tomorrow!`
    ],

    descriptionList: [
        `Bifensis Dual Defense: Helps to protect your cat from the inside and out. 
            Scientifically proven to stimulate the natural antibody production within the intestinal immune system. 
            Omega 6 fatty acids promote healthy skin and fur`,
        `Balanced dry food with health benefits, for adult cats 1 year and over`,
        `Salmon as main ingredient: A good source of valuable animal protein and unsaturated fatty acids`,
        `Reduces tartar build-up: Proven to reduce tartar by up to 40%`,
        `Healthy urinary tract: A balanced mineral content promotes urinary tract health`,
        `High nutrient absorbency: The nutrients in the high-quality ingredients are easy to absorb`,
        `Strong bones: With vitamin D and rich in important minerals for healthy, strong bone`,
        `Balanced diet: Important key nutrients such as vitamins, minerals and trace elements support your cat’s health`,
        `Whole grains`,
        `Handy zip bag: Resealable packaging helps to retain aroma`,
        `Free from artificial additives, colour, taste enhancers and preservatives`,
        `Contains taurine: Vital nutrient for cats, important for healthy eyesight and cardiac function`,
        `Developed by experts: Recipe is based on the most up to date scientific findings and recommended by vets`
    ],

    ingredients: [
        {
            ingredients: `Salmon (17%) (including head, bone, meat), dried poultry protein, wheat (16%), corn, 
                soya meal, wheat gluten, animal fats, corn protein meal, dried chicory root (2%), 
                corn grits, dried beet pulp, minerals, digest (with added heat treated Lactobacillus Delbrueckii and Fermentum powder 0.025%), yeasts.`,

            additives: `Vitamin A (34 000 IU), vitamin D3 (1100 IU), vitamin E (400 IU), vitamin C (140mg), 
                taurine (700mg), iron (II) sulphate monohydrate (Fe: 110mg), calcium iodate anhydrous (I: 1.7mg), 
                copper (II) sulphate pentahydrate (Cu: 11mg), manganous sulphate monohydrate (Mn: 40mg), 
                zinc sulphate monohydrate (Zn: 100mg), sodium selenite (Se: 0.12mg).
                Antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '34.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '2.5 %' },
        { name: 'ash', value: '7.5 %' },
        { name: 'omega-3 fats', value: '0.3 %' },
        { name: 'omega-6 fats', value: '2.2 %' },
    ],

    feedingTitle: `Please note that these are guidelines only. Actual feeding amounts depend on your pet's age,
        activity levels and other circumstances. Monitor your pet's weight and adjust feeding amounts as required. 
        Fresh water should be provided at all times.`,

    feeding: [
        { kilo: '2-4kg', grams: '30 - 60g' },
        { kilo: '4-6kg', grams: '60 - 85g' },
        { kilo: '6-8kg', grams: '85 - 115g' },
    ]
}