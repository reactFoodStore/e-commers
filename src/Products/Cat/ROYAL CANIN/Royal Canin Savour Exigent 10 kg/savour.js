import { generatorID } from "@/Hooks/idGenerator"

export const savour = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Savour Exigent',

    img: 'https://i.ibb.co/5gvShhsP/Royal-Canin-Savour-Exigent.webp',

    pictures: [
        'https://i.ibb.co/5gvShhsP/Royal-Canin-Savour-Exigent.webp',
        'https://i.ibb.co/CsmqmQWK/Royal-Canin-Savour-Exigent1.webp',
        'https://i.ibb.co/rRjbL5cp/Royal-Canin-Savour-Exigent2.webp',
        'https://i.ibb.co/nqQs55Jj/Royal-Canin-Savour-Exigent3.webp',
        'https://i.ibb.co/pY65pnk/Royal-Canin-Savour-Exigent4.webp'
    ],

    title: `Wholesome dry food for fussy, 
        texture-sensitive adult cats, with two different kibble types for best acceptance and helping to 
        support healthy digestion and ideal weight.`,

    choiceItem: [
        {
            package: '2kg',
            price: 21.09
        },
        {
            package: '4kg',
            price: 35.69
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
        `Cats are their own creatures, which can make it complicated to find the ideal food for everyone. 
            This is particularly true for fussier cats! This Royal Canin Exigent Fussy Cats - Savour Sensation contains two different 
            kibble types to help meet the individual needs of cats, offering differences in flavour and shape. 
            This helps to cover a broad range of flavours and preferences and boosts the chance of good acceptance.`,
        `This can help to ensure that cats take in sufficient nutrition, 
            as they are treated to tasty flavours that help boost their appetites. 
            Make eating fun and enjoyable for everyone!`,
        `Mixed feeding - cleverly combined: in order to meet the individual preferences of cats, 
            Royal Canin is also available in a wet food format with tender moist food. Wet food is particularly tasty for cats, 
            as well as helping to offer valuable nutrients and encourage a good fluid intake for healthy kidneys and urinary system. `,
        `All Royal Canin products undergo thorough quality controls to ensure optimum food quality and to provide food that is appropriate 
            for your cat's individual nutritional needs and lifestyle. 
            This means that Royal Canin cat food offers high-quality, balanced nutrition.`
    ],

    descriptionList: [
        `2 kibble types: each pack offers two different textures and flavours`,
        `Appetite-stimulating: thanks to the tasty recipes`,
        `Can promote good digestion: with regular nutrient intake that supports healthy gut flora`,
        `Ideal weight maintenance: thanks to the specially adapted energy content`,
        `Glossy coat: borage oil offers omega-6 fatty acids that support skin and coat health`,
    ],

    ingredients: [
        {
            ingredients: `Maize, poultry meal, rice, vegetable protein isolate*, animal fat, maize gluten meal, 
                hydrolysed animal protein, lignocellulose, minerals, dried beet pulp, yeast, soya oil, 
                fructo-oligosaccharides, paprika extract, borage oil.`,

            additives: `Vitamin A (15,700 IU), Vitamin D3 (800 IU), E1 [iron] (38mg), E2 [iodine] (2.9mg), 
                    E4 [copper] (6mg), E5 [manganese] (49mg), E6 [zinc] (162mg), E8 [selenium] (0.1mg), preservatives, antioxidants.`
        },

    ],

    constituents: [
        { name: 'protein', value: '33.0 %' },
        { name: 'fat', value: '16.0 %' },
        { name: 'fibre', value: '3.5 %' },
        { name: 'ash', value: '6.6 %' },
        { name: 'calcium', value: '1.06 %' },
        { name: 'magnesium', value: '0.08 %' },
        { name: 'chloride', value: '0.47 %' },
        { name: 'moisture', value: '5.5 %' },
    ],

    feedingTitle: `Your pet will need time to get used to the new food. 
        To avoid digestion problems please gradually increase the amount mixed in with your pet’s usual food.
        The amounts stated here are guidelines only and should be adapted to meet your cat's specific dietary needs. 
        Age, activity levels and environment should be particularly taken into consideration.`,

    feeding: [
        { kilo: '2kg', grams: '30 - 45g' },
        { kilo: '4kg', grams: '60 - 80g' },
        { kilo: '6kg', grams: '85 - 120g' },
        { kilo: '8kg', grams: '115 - 160g' },
        { kilo: '10kg', grams: '145 - 150g' },
    ]
}