import { generatorID } from "@/Hooks/idGenerator"

export const sensible = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Sensible',

    img: 'https://i.ibb.co/WNFx4HgZ/Royal-Canin-Sensible.webp',

    pictures: [
        'https://i.ibb.co/WNFx4HgZ/Royal-Canin-Sensible.webp',
        'https://i.ibb.co/VYBVMgxq/Royal-Canin-Sensible1.webp',
        'https://i.ibb.co/RGz2FyZt/Royal-Canin-Sensible2.webp'
    ],

    title: `High-quality dry food for adult cats with sensitive digestive systems, 
            for highest digestibility and improved wellbeing in a healthy recipe designed to promote a balanced intestinal flora.`,

    choiceItem: [
        {
            package: '2kg',
            price: 18.29
        },
        {
            package: '4kg',
            price: 33.49
        },
        {
            package: '10kg',
            price: 59.49
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 117.49
        }
    ],

    description: [
        `Having a sensitive digestion can make finding the right food for your cat a real problem. 
            Royal Canin Sensible 33 Cat has been developed to solve that problem! 
            The exclusive nutrient combination helps to strengthen and support the digestive system, improving your cat's overall feeling of wellbeing.`,
        `The kibble comes in a range of different shapes and flavours, 
            helping to ensure even fussy cats can find something to enjoy and contributing to a well accepted taste experience.`,
        `Royal Canin Sensible 33 Cat helps to encourage long-term digestive security and gut health.`,
        `All Royal Canin products undergo thorough quality controls to ensure optimum food quality and to provide food that 
            is appropriate for your cat's individual nutritional needs and lifestyle. 
            This means that Royal Canin cat food offers high-quality, balanced nutrition.`
    ],

    descriptionList: [
        `For sensitive digestion: L.I.P. proteins are easy to digest and can support a healthy digestive system`,
        `Digestive security: the exclusive nutrient combination can ensure long-term gut happiness`,
        `Healthy urinary tract: through a specially tailored mineral content`,
        `Rice: can help to improve digestion`,
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein, rice, animal fat, maize, vegetable protein isolate*, 
                dried pork protein*, wheat feed meal, wheat, hydrolysed animal protein, maize gluten meal, 
                yeast and its derivatives, dried beet pulp, minerals, fish oil, lignocellulose, soya oil, fructo-oligosaccharides.`,

            additives: `Vitamin A (18,500 IU), vitamin D3 (1000 IU), E1 [iron] (38mg), 
                E2 [iodine] (3.8mg), E4 [copper] (12mg), E5 [manganese] (50mg), E6 [zinc] (150mg), E8 [selenium] (0.1mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '33.0 %' },
        { name: 'fat', value: '22.0 %' },
        { name: 'fibre', value: '1.6 %' },
        { name: 'ash', value: '7.4 %' }
    ],

    feedingTitle: `The amounts stated here are guidelines only and should be adapted to meet your cat's specific dietary needs.
         Age, activity levels and environment should be particularly taken into consideration.`,

    feeding: [
        { kilo: '3kg', grams: '30 - 39g' },
        { kilo: '4kg', grams: '39 - 48g' },
        { kilo: '6kg', grams: '51 - 64g' },
    ]
}