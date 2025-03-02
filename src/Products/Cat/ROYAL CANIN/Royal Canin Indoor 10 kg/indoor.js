import { generatorID } from "@/Hooks/idGenerator"

export const indoor = {
    id: generatorID(),

    inStock: true,

    name: 'Royal Canin Indoor',

    img: 'https://i.ibb.co/KcP6mmSp/Royal-Canin-Indoor.webp',

    pictures: [
        'https://i.ibb.co/KcP6mmSp/Royal-Canin-Indoor.webp',
        'https://i.ibb.co/hFSY06hd/Royal-Canin-Indoor1.webp',
        'https://i.ibb.co/KcQKRsPK/Royal-Canin-Indoor5.webp',
        'https://i.ibb.co/Q7FCjNYQ/Royal-Canin-Indoor6.webp',
        'https://i.ibb.co/zhRx1BTn/Royal-Canin-Indoor4.webp'
    ],

    title: `A complete dry cat food for adult indoor cats, with an adapted calorie content and designed to reduce hairballs and stool odour, 
            as well as promoting dental hygiene and healthy urinary tract.`,

    choiceItem: [
        {
            package: '2kg',
            price: 20.39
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
        `Indoor cats move significantly less than other cats who are free to roam around outside.
             This lack of movement can cause slower digestion, smelly stool and even weight gain and obesity.`,
        `This Royal Canin Indoor 27 Cat has been specially developed to meet the unique nutritional needs of indoor cats.
            It contains high-quality L.I.P. proteins from selected, easily digestible protein sources with high biological value. 
            This helps to reduce stool intensity as well as odour.`,
        `Royal Canin Indoor 27 Cat also contains special nutritious fibres such as psyllium, 
            which help to regulate the digestive system to ensure that swallowed hairs can move easily through the system, 
            rather than causing your cat to vomit. Together with a moderate fat content, 
            this contributes to your indoor cat maintaining an ideal bodyweight and thus being able to live a healthy life.`,
        `All Royal Canin products undergo strict quality controls, 
            in order to ensure your cat receives a premium quality food adapted to meet its individual nutritional needs and specific lifestyle. 
            This means that Royal Canin offers your cat high-quality, balanced nutrition.`
    ],

    descriptionList: [
        `Reduces stool volume and odour: highly-digestible L.I.P. proteins with high biological value`,
        `Moderate fat content: contributes to an ideal weight`,
        `Minimises hairball build up: natural nutritious fibres to regulate digestion`,
        `Urinary tract health: adapted mineral content for an ideal pH value in the urine`,
        `Dental hygiene: sodium polyphosphate binds calcium in the mouth, reducing the build up of tartar`,
        `Natural immune strength: supported by an antioxidant complex with vitamin E`,
    ],

    ingredients: [
        {
            ingredients: `Poultry protein (dried), rice, wheat, maize, vegetable protein isolate*, 
                    animal fat, animal protein (hydrolysed), wheat flour, lignocellulose, dried beet pulp, yeast and its derivatives, 
                    soya oil, minerals, fructo-oligosaccharides, fish oil, psyllium (seeds and husks: 0.5%).
                    *L.I.P. : proteins selected for their very high assimilation.`,

            additives: `Vitamin A (13,500 IU), vitamin D3 (700 IU), E1 [iron] (42mg), E2 [iodine] (4.2mg), 
                        E4 [copper] (13mg), E5 [manganese] (55mg), E6 [zinc] (164mg), E8 [selenium] (0.09mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '27.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '4.0 %' },
        { name: 'ash', value: '7.0 %' },
        { name: 'calcium', value: '1.01 %' },
        { name: 'phosphorus', value: '0.84 %' },
        { name: 'magnesium', value: '0.07 %' },
        { name: 'chloride', value: '0.7 %' },
        { name: 'moisture', value: '5.5 %' }
    ],

    feedingTitle: `The amounts stated here are guidelines only and should be adapted to meet your cat's specific dietary needs. 
                    Age, activity levels and environment should be particularly taken into consideration.
                    If your cat becomes overweight, the daily portion should be reduced in size.`,

    feeding: [
        { kilo: '2kg', grams: '34g' },
        { kilo: '4kg', grams: '55g' },
        { kilo: '6kg', grams: '74g' },
        { kilo: '8kg', grams: '91g' },
        { kilo: '10kg', grams: '106g' },
    ]
}