import { generatorID } from "@/Hooks/idGenerator"

export const iamsOcean = {
    id: generatorID(),

    inStock: true,

    name: 'IAMS Nutrition Adult Cat with Ocean Fish',

    img: 'https://i.ibb.co/XfFWVhKW/IAMS-Advanced-Nutrition-Adult-Cat-with-Ocean-Fish.webp',

    pictures: [
        'https://i.ibb.co/XfFWVhKW/IAMS-Advanced-Nutrition-Adult-Cat-with-Ocean-Fish.webp',
        'https://i.ibb.co/BKz4T59n/IAMS-Advanced-Nutrition-Adult-Cat-with-Ocean-Fish1.webp',
        'https://i.ibb.co/jvzxbwZD/IAMS-Advanced-Nutrition-Adult-Cat-with-Ocean-Fish2.webp',
        'https://i.ibb.co/TBxHf64F/IAMS-Advanced-Nutrition-Adult-Cat-with-Ocean-Fish3.webp',
        'https://i.ibb.co/qFWqcdDc/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken6.webp'
    ],

    title: `Complete dry food for adult cats, with a digestible recipe including chicken and fish for high-quality protein, 
                enriched with omega fatty acids, prebiotics and antioxidants, with tailored kibble.`,

    choiceItem: [
        {
            package: '10kg',
            price: 32.29
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 62.9
        }
    ],

    description: [
        `If you are looking for a cat food that provides your cuddly tiger with all the nutrients it needs every day and tastes delicious, 
            then IAMS Advanced Nutrition Adult Cat with Ocean Fish is a good choice. 
            With a delicious chicken and fish flavour, 
            the dry food satisfies even the pickiest of gourmets and provides all the important nutrients that adult cats need.`,
        `The cat food is prepared with easily digestible ingredients and a wheat-free recipe. 
            The prebiotics it contains can promote normal digestion. IAMS Advanced Nutrition Adult Cat with Ocean Fish is also enriched with fish oil, 
            which serves as an additional source of omega fatty acids. 
            Among other things, these can support normal skin and a shiny coat. 
            It also contains antioxidants such as vitamins A and E, which can contribute to the normal functioning of the immune system.`,
    ],

    descriptionList: [
        `Balanced dry food for adult cats`,
        `Protein-rich: plenty of poultry and tasty ocean fish, sources of high-quality protein (88% animal protein of the total protein content)`,
        `Delicious flavour: distinct delicious recipe that is well-accepted even by fussier cats`,
        `Easy to digest: made with highly-digestible ingredients in a recipe free from wheat`,
        `Made with fish oil: provides omega fatty acids to support healthy skin and coat`,
        `Enriched with antioxidants: to support the immune system`,
        `Source of prebiotics: with FOS, to support healthy digestion`,
        `Contains taurine: an essential amino acid to support vision and heart function`,
        `Optimum urine pH value: tailored recipe to support a healthy urinary tract`,
        `Without fillers, artificial colours or flavours, or GMOs`,
        `Complete and balanced: rich in vitamins and minerals, ideal as a complete food for dailly feeding`,
        `High-quality: with selected ingredients, high-quality preparation`,
        `Optimised kibble: size and shape tailored to feline jaws`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (40%) [chicken 24%, a natural source of taurine], maize, 
                pork fat, ocean fish (4%), rice, dried sugar beet pulp (1.9%), chicken stock, 
                fructo-oligosaccharide (0.7%), fish oil, potassium chloride.`,

            additives: `Vitamin A (50,000 IU), vitamin D3 (1438 IU), vitamin E (124mg), 
                cuprous sulphate pentahydrate [copper] (7mg), potassium iodide [iodine] (0.9mg), 
                manganous sulphate monohydrate [manganese] (32mg), zinc oxide [zinc] (80mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '35.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '1.9 %' },
        { name: 'ash', value: '6.6 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '1.1 %' },
        { name: 'omega-3 fats', value: '0.25 %' },
        { name: 'omega-6 fats', value: '2.7 %' },
        { name: 'taurine', value: '0.2 %' }
    ],

    feedingTitle: `Ensure fresh drinking water is always available. 
        Your cat may need more or less food than recommended depending on its age, temperament and activity levels. 
        Adapt your cat to this meal over 4 days. 
        This bag contains approximately 46 meals, based on an average 4kg cat eating two meals per day.`,

    feeding: [
        { kilo: '2kg', grams: '30 - 40g' },
        { kilo: '4kg', grams: '40 - 55g' },
        { kilo: '6kg', grams: '65 - 85g' },
        { kilo: '7kg', grams: '70 - 95g' }  
    ]
}