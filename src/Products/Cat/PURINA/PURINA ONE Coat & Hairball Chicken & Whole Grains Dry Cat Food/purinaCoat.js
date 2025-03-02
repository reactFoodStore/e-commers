import { generatorID } from "@/Hooks/idGenerator"

export const coat = {
    id: generatorID(),

    inStock: true,

    name: 'PURINA ONE Coat & Hairball Chicken & Whole Grains Dry Food',

    img: 'https://i.ibb.co/Cs551JDf/PURINA-ONE-Coat-Hairball-Chicken-Whole-Grains-Dry-Cat-Food1.webp',

    pictures: [
        'https://i.ibb.co/Cs551JDf/PURINA-ONE-Coat-Hairball-Chicken-Whole-Grains-Dry-Cat-Food1.webp',
        'https://i.ibb.co/6Q9k2JV/PURINA-ONE-Coat-Hairball-Chicken-Whole-Grains-Dry-Cat-Food2.webp',
        'https://i.ibb.co/b5bKTMfp/PURINA-ONE-Coat-Hairball-Chicken-Whole-Grains-Dry-Cat-Food5.webp',
        'https://i.ibb.co/VcfsWB6d/PURINA-ONE-Coat-Hairball-Chicken-Whole-Grains-Dry-Cat-Food6.webp',
        'https://i.ibb.co/qFr0THWJ/PURINA-ONE-Coat-Hairball-Chicken-Whole-Grains-Dry-Cat-Food7.webp'
    ],

    title: `Dry cat food with quality protein, it helps minimises hairball formation and encourages a beautiful coat. 
            With Bifensis Dual Defense, a unique formula which supports your cat’s health inside and out`,

    choiceItem: [
        {
            package: '2.8kg',
            price: 14.99
        },
        {
            package: "Economy Pack: 2 x 2.8kg",
            price: 28.49
        }
    ],

    description: [
        `PURINA ONE Coat & Hairball dry cat food has been specifically developed to support healthy, 
            supple skin and a silky soft, shiny fur. The balanced food contains all the nutrients your cat needs to stay healthy. 
            It also contains the innovative Bifensis Dual Defense formula which supports your cat’s health inside and out. 
            The tasty kibble is made with a special combination of fibres which help to transport swallowed hair through the digestive system. 
            This reduces hairball formation. PURINA ONE Coat & Hairball also contains premium protein, 
            vitamins and key nutrients which support healthy skin and fur and also help to reduce excessive shedding. 
            PURINA ONE Bifensis formula was developed by Purina’s veterinary and nutritional experts to help support your cat’s health inside and out. 
            This tasty kibble encourages a healthy digestive system and is scientifically proven to stimulate the intestinal immune system into secreting antibodies.`,
        `PURINA ONE Coat & Hairball dry cat food is based on the most up to date scientific findings and meets your 
            pet’s nutritional needs for every life stage and lifestyle. 
            It also contains valuable omega fatty acids and zinc which promote supple, soft skin and shiny fur. 
            The crunchy kibble can also help to reduce tartar build-up by up to 40% and the balanced mix of minerals supports a healthy urinary tract.
            Vitamin D and other important nutrients help to ensure that your cat’s bones are strong and healthy.`,
    ],

    descriptionList: [
        `Balanced dry food with health benefits, for adult cats 1 year and over`,
        `Formulated specifically to support healthy skin and beautiful fur`,
        `Bifensis Dual Defense: Helps to protect your cat from the inside and out. 
            Scientifically proven to stimulate the natural antibody production within the intestinal immune system.
            Omega 6 fatty acids promote healthy skin and fur`,
        `Reduces hairball formation: A special fibre mix helps to transport swallowed hair through the digestive system`,
        `Limits excessive shedding: Top quality protein and vital nutrient levels help to control shedding`,
        `High nutrient absorbency: The nutrients in the high-quality ingredients are easy to absorb`,
        `Healthy urinary tract: A balanced mineral content promotes urinary tract health`,
        `Balanced diet: Important key nutrients such as vitamins, minerals and trace elements support your cat’s health`,
        `Chicken as main ingredient: Full of valuable animal protein`,
        `Whole grains`,
        `Contains taurine: Vital nutrient for cats, important for cardiac function and eyesight`,
        `Free from artificial additives, colour, taste enhancers and preservatives`,
        `Developed by experts: Recipe is based on the most up to date scientific findings and recommended by vets`,
        `Handy zip bag: Re-sealable packaging helps to retain aroma`
    ],

    ingredients: [
        {
            ingredients: `Chicken (17%), dried poultry protein, wholegrain wheat (14%), maize, wheat gluten meal,
                         maize gluten meal, animal fat, dried beet, dried chicory root (2%), soya meal, minerals, 
                        digest (with added heat treated Lactobacillus Delbrueckii and Fermentum powder 0.025%), yeast, fish oil.`,

            additives: `Nutritional additives per kg:
                        Vitamin A (33,750 IU), vitamin D3 (1100 IU), vitamin E (400 IU), vitamin C (140mg), 
                        anhydrous calcium iodate (2.5mg), iron sulphate monohydrate (190mg), copper sulphate (39mg), 
                        manganese sulphate monohydrate (94mg), sodium selenite (0.24mg) zinc sulphate monohydrate (330mg), taurine (700mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '34.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '6.0 %' },
        { name: 'ash', value: '7.5 %' },
        { name: 'omega-3 fats', value: '0.2 %' },
        { name: 'omega-6 fats', value: '2.0 %' },
    ],

    feedingTitle: `Please note that these are guidelines only. Actual feeding amounts depend on your pet's age, 
                    activity levels and other circumstances. Monitor your pet's weight and adjust feeding amounts as required.
                    Fresh water should be provided at all times.`,

    feeding: [
        { kilo: '2-4kg', grams: '30 - 60g' },
        { kilo: '4-6kg', grams: '60 - 90g' },
        { kilo: '6-8kg', grams: '90 - 120g' }
    ]
}