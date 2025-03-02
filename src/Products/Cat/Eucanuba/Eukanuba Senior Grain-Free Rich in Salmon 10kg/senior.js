import { generatorID } from "@/Hooks/idGenerator"

export const seniorGrain = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Senior Grain-Free Rich in',

    img: 'https://i.ibb.co/KxxSVh4S/Eukanuba-Senior-Grain-Free-Rich-in-Salmon.webp',

    pictures: [
        'https://i.ibb.co/KxxSVh4S/Eukanuba-Senior-Grain-Free-Rich-in-Salmon.webp',
        'https://i.ibb.co/qY2RRXx9/Eukanuba-Senior-Grain-Free-Rich-in-Salmo2.webp',
       
    ],

    title: `Wholesome dry food for senior cats, with succulent salmon as the main ingredient,
     combined with digestible carbohydrates from potato and peas, 
     free from grains and enriched with beneficial taurine.`,

    choiceItem: [
        {
            package: '2kg',
            price: 20.29
        },
        {
            package: '10kg',
            price: 54.99
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 108.49
        }
    ],

    description: [
        `Your cat can reach a stately age, allowing you to share many years together. 
            Eukanuba Senior Grain-Free Rich in Salmon is the ideal choice to provide your cat with all the important nutrients it needs, 
            even into its senior years. It is prepared with exquisite animal ingredients in the form of chicken, 
            turkey and freshly frozen salmon, providing your senior cat with species-appropriate protein to support muscle mass maintenance. 
            The taste is completed perfectly by the easily digestible carbohydrate sources potatoes and peas!`,
        `Eukanuba Senior Grain-Free Rich in Salmon also contains the essential amino acid taurine, 
            which is extremely important for cats of all ages in helping to keep your pet's heart functioning normally as it ages.
            This delicious kibble also contains valuable omega-3 fatty acids from salmon as well as yeast, 
            which is naturally rich in valuable vitamins and essential amino acids!`,
    ],

    descriptionList: [
        `Balanced complete food for senior cats`,
        `For a vital life, even in old age`,
        `Prepared with tender salmon: for an irresistible feast for the palate`,
        `Species-appropriate protein supply: 79% animal protein in the total protein content`,
        `Potatoes and peas: easily-digestible sources of carbohydrates with minerals and fibre`,
        `Source of antioxidants: can strengthen the body's defenses`,
        `Taurine: important amino acid, may support normal heart function`,
        `With L-carnitine`,
        `Omega-3 fatty acids: from natural sources, namely salmon`,
        `Special ingredient yeast: contains numerous vitamins and essential amino acids`,
        `Prebiotics and fibre: good for digestion`,
        `Absolutely no grain: also suitable for cats that have difficulty digesting grain`,
        `Top quality from the Netherlands`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (31%, of which 19% chicken), freshly frozen salmon (20%),
                potato, whole peas, poultry fat, dried sugar beet pulp (1.7%), chicken gravy, 
                fructo-oligosaccharides (0.65%), dried brewer's yeast, dried apple pomace.`,

            additives: `Vitamin A (50,000 IU), vitamin D3 (1,438 IU), vitamin E (124mg), 
                L-carnitine (100mg), copper [as cupric-(II)-sulphate pentahydrate] (7.7mg), 
                iodine [as potassium iodide] (1mg), manganese [as manganous sulphate monohydrate] (35mg), zinc [as zinc oxide] (88mg).
`
        },

    ],

    constituents: [
        { name: 'protein', value: '37.0 %' },
        { name: 'fat', value: '12.0 %' },
        { name: 'fibre', value: '2.8 %' },
        { name: 'ash', value: '6.8 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '1.1 %' },
        { name: 'omega-3 fats', value: '1.0 %' },
        { name: 'omega-6 fats', value: '2.22 %' },
        { name: 'taurine', value: '0.2 %' }
    ],

    feedingTitle: `Eukanuba Senior Grain Free Rich in Salmon is a complete food for cats.`,

    feeding: [
        { kilo: '2kg', grams: '30 - 40g' },
        { kilo: '4kg', grams: '55 - 80g' },
        { kilo: '6kg', grams: '85 - 120g' },
        { kilo: '8kg', grams: '115 - 160g' },
        { kilo: '10kg', grams: '140 - 200g' },
    ]
}