import { generatorID } from "@/Hooks/idGenerator"

export const kitten = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Kitten',

    img: 'https://i.ibb.co/3yhbhg2N/Royal-Canin-Kitten.webp',

    pictures: [
        'https://i.ibb.co/20ZKHw3T/Royal-Canin-Kitten1.webp',
        'https://i.ibb.co/VYL9mn6y/Royal-Canin-Kitten3.webp',
        'https://i.ibb.co/nsTqzppq/Royal-Canin-Kitten5.webp',
        'https://i.ibb.co/N2w5D6P5/Royal-Canin-Kitten6.webp',
        'https://i.ibb.co/dwVhnKF0/Royal-Canin-Kitten7.webp',
        'https://i.ibb.co/HDJGH2RB/Royal-Canin-Kitten8.webp',
    ],

    title: `Dry food for kittens up to 12 months old, helping to support healthy growth and promoting normal brain and vision development, 
            with highly-digestible proteins in a recipe to support natural immunity`,

    choiceItem: [
        {
            package: '2kg',
            price: 22.79
        },
        {
            package: '4kg',
            price: 38.39
        },
        {
            package: "10kg",
            price: 75.69
        },
        {
            package: 'Economy Pack: 2 x 10kg',
            price: 149.49
        }  
    ],

    description: [
        `When your kitten is around 4 months old, its growth starts to slow down but its activity levels continue to be as high as ever! During this time, 
            your kitten requires tailored nutrition such as this Royal Canin Kitten to help support healthy development of bones,
            muscles, organs, immune system and nervous system.`,
        `Royal Canin Kitten dry cat food has been specially developed to meet the nutritional needs of kittens in the "consolidation phase", 
            which occurs between the 4th and 12th months of life`,
        `This tailored Royal Canin Kitten food contains tailored levels of protein, minerals and vitamins, 
            all designed to meet the increasing energy needs of your kitten and support healthy bone and muscle growth.`,
        `The kibble also contains nutrients such as vitamins C and E, which help your kitten to develop an optimum immune system. 
            Omega-3 fatty acids support the natural development of the brain and promote healthy eyesight. 
            A combination of beneficial prebiotics (MOS) and highly-digestible proteins ensures that Royal Canin Kitten helps your young cat 
            to achieve an ideal gut flora balance, boosting healthy digestion.`
    ],

    descriptionList: [
        `Special dry food for kittens aged 4-12 months`,
        `Supports growth: tailored protein, vitamin and mineral contents`,
        `Immune system development: with nutrients including vitamins C and E`,
        `Promotes healthy brain development: contains essential omega-3 fatty acids`,
        `For balance in the gut flora: prebiotics and highly-digestible proteins`,
        `Dental health: specially designed kibble for the small jaws of kittens, with a mechanical brushing effect`,
    ],

    ingredients: [
        {
            ingredients: `Dried poultry protein, rice, wheat gluten meal*, animal fat, maize feed meal, 
            hydrolysed animal protein, wheat feed meal, maize gluten meal, yeast by-products, dried beet pulp, 
            lignocellulose, minerals, soya oil, fish oil, psyllium [husks and seeds], fructo-oligosaccharides, 
            hydrolysed yeast [source of mannan-oligosaccharides and beta-glucan] (0.29%), algae oil Schizochytrium sp. [source of DHA], marigold meal.`,

            additives: `Vitamin A (21,000 IU), vitamin D3 (800 IU), vitamin E (500mg), vitamin C (200mg), iron (32mg), 
                        iodine (3.2mg), copper (10mg), manganese (42mg), zinc (126.5mg), selenium (0.05mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '36.0 %' },
        { name: 'fat', value: '18.0 %' },
        { name: 'fibre', value: '2.3 %' },
        { name: 'ash', value: '7.8 %' },
        { name: 'omega-3 fats', value: '0.18 %' },
    ],

    feedingTitle: `Royal Canin Kitten is a complete food for cats between ages 4-12 months.`,

    feeding: [
        { kilo: '0.4-1kg', grams: '29 - 48g' },
        { kilo: '1.3-2kg', grams: '61 - 66g' },
        { kilo: '2-3kg', grams: '66 - 69g + 1pouch' },
    ]
}