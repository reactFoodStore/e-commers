import { generatorID } from "@/Hooks/idGenerator"

export const sensitive = {
    id: generatorID(),

    inStock: true,

    name: 'PURINA ONE Sensitive Turkey & Rice Dry Cat Food',

    img: 'https://i.ibb.co/20YYF7pw/PURINA-ONE-Sensitive-Turkey-Rice-Dry-Cat-Food.webp',

    pictures: [
        'https://i.ibb.co/20YYF7pw/PURINA-ONE-Sensitive-Turkey-Rice-Dry-Cat-Food.webp',
        'https://i.ibb.co/DPt4cs53/PURINA-ONE-Sensitive-Turkey-Rice-Dry-Cat-Food1.webp',
        'https://i.ibb.co/5XCmZLzJ/PURINA-ONE-Sensitive-Turkey-Rice-Dry-Cat-Food3.webp',
        'https://i.ibb.co/Jw2SGHbD/PURINA-ONE-Sensitive-Turkey-Rice-Dry-Cat-Food4.webp',
        'https://i.ibb.co/VYZLXhXQ/PURINA-ONE-Sensitive-Turkey-Rice-Dry-Cat-Food5.webp'
    ],

    title: `Highly digestible dry food, rich in tasty turkey and rice. 
        The selected protein sources help food intolerance and omega 6 fatty acids support healthy skin and fur. 
        With Bifensis Dual Defense formula.`,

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
        `When your cat's gut microbiome is balanced, it shows on the outside.
            Having a balanced gut microbiome is essential for the good health of your cat. It has a direct impact on their immune system.
            The microbiome is an ecosystem containing trillions of microorganisms that live in the gut and are unique to each cat. 
            The balance of microorganisms is important to make positive effect on your cat’s digestive health, immune system, and overall wellbeing.`,
        `PURINA ONE Sensitive - Rich in Turkey & Rice is a complete dry cat food which has been formulated to specifically address 
            the needs of choosy cats and those which suffer from sensitive digestions or food intolerances. 
            PURINA ONE Sensitive provides the right balance of nutrients for your sensitive cat and the innovative Bifensis Dual 
            Defense formula supports your cat’s natural defences while helping to keep your cat healthy both from the inside and the out. 
            Omega 6 fatty acids and a balanced portion of zinc help to keep your cat’s skin supple and fur shiny. 
            A mix of natural fibres make sure that swallowed hair is transported easily through the digestive system and this helps to reduce hairball formation. 
            This tasty kibble also includes chicory, a natural ingredient which helps to reduce nasty litter box smells.`,
    ],

    descriptionList: [
        `Reduced sources of protein: turkey is easy to digest and a good source of low allergen protein`,
        `Top quality ingredients: easy to digest and with a great taste`,
        `Chicory: contains natural fibres which helps to reduce faecal odour as well as encouraging a healthy digestion`,
        `Yeast: provides vitamins, nutrients and antioxidants which have a beneficial effect on the immune system`,
        `Free from artificial additives, colour, taste enhancers and preservatives`,
        `Developed by experts: Recipe is based on the most up to date scientific findings and recommended by vets`,
        `Handy zip bag: Resealable packaging helps to retain aroma`,
    ],

    ingredients: [
        {
            ingredients: `Turkey (18%) (including bone, meat, skin), rice (15%), dried turkey protein, corn, corn protein meal,
                pea protein, animal fats, soya meal, dried chicory root* (2%), minerals, 
                digest (with added heat treated Lactobacillus Delbrueckii and Fermentum powder 0.025%), yeasts, fish oil.`,

            additives: `Vitamin A (48000 IU), vitamin D (1300 IU), vitamin E (460 IU), vitamin C (140mg), taurine (700mg), 
                        iron (II) sulphate monohydrate (Fe: 105mg), calcium iodate anhydrous (I: 1.6mg), 
                        copper (II) sulphate pentahydrate (Cu: 11mg), manganous sulphate monohydrate (Mn: 39mg), 
                        zinc sulphate monohydrate (Zn: 98), sodium selenite (Se: 0.11).`
        },

    ],

    constituents: [
        { name: 'protein', value: '36.0 %' },
        { name: 'fat', value: '16.0 %' },
        { name: 'fibre', value: '2.0 %' },
        { name: 'ash', value: '7.5 %' },
        { name: 'omega-3 fats', value: '0.3 %' },
        { name: 'omega-6 fats', value: '2.5 %' },
    ],

    feedingTitle: `Please note that these are guidelines only. Actual feeding amounts depend on your pet's age, 
            activity levels and other circumstances. Monitor your pet's weight and adjust feeding amounts as required. 
            Fresh water should be provided at all times.`,

    feeding: [
        { kilo: '2-4kg', grams: '30 - 60g' },
        { kilo: '4-6kg', grams: '60 - 85g' },
        { kilo: '6-8kg', grams: '85 - 115g' }
    ]
}