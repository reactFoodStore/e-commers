import { generatorID } from "@/Hooks/idGenerator"

export const chicken = {
    id: generatorID(),

    inStock: true,

    name: 'IAMS Nutrition Adult Cat with Chicken',

    img: 'https://i.ibb.co/VcrHVppf/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken.webp',

    pictures: [
        'https://i.ibb.co/VcrHVppf/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken.webp',
        'https://i.ibb.co/ycxjqfkP/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken1.webp',
        'https://i.ibb.co/TBmLmq0Z/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken3.webp',
        'https://i.ibb.co/HD9D3ftd/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken5.webp',
        'https://i.ibb.co/qFWqcdDc/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken6.webp'
    ],

    title: `Balanced complete food for cats, made with fresh chicken and turkey for a high protein content,
             a source of taurine, omega fatty acids and prebiotics, in an optimised kibble for best acceptance`,

    choiceItem: [
        {
            package: '3kg',
            price: 17.69
        },
        {
            package: '10kg',
            price: 32.29
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 62.99
        }
    ],

    description: [
        `Plenty of delicious poultry combined with a few beneficial extras, 
            this IAMS Advanced Nutrition Adult Cat with Chicken tastes amazing and offers your cat everything it needs for ideal nutrition. 
            This dry food has a complete recipe that is ideally suited for nourishing your adult cat. 
            It contains highly-digestible ingredients offering a range of health benefits`,
        `This IAMS Advanced Nutrition Adult Cat with Chicken has a high content of animal protein, 
            which is essential for maintaining muscles. It is completed with selected animal and vegetable ingredients, 
            which provide prebiotics, omega fatty acids and vitamins. 
            The recipe of this IAMS Advanced Nutrition Adult Cat with Chicken also contains beneficial minerals and trace elements.`,
    ],

    descriptionList: [
        `Complete food for adult cats`,
        `Delicious enjoyment: plenty of fresh chicken and turkey, a particularly tasty recipe that is well-accepted`,
        `Plenty of beneficial protein: high proportion of animal protein in relation to the total protein content, to support lean muscle maintenance`,
        `Nutrient-rich: with added vitamins, minerals and trace elements`,
        `Digestible: recipe free from wheat, with digestible ingredients and prebiotics (FOS) to support healthy digestion`,
        `For skin and coat: with fish oil, to provide beneficial omega fatty acids`,
        `With antioxidants: selected vitamins and nutrients to support the immune system`,
        `Tailored recipe for the urinary tract: promotes optimum pH value in the urine`,
        `Source of taurine: essential amino acid for healthy vision`,
        `High quality: prepared with selected, high-quality ingredients`,
        `Without added colours or flavours`,
        `No fillers or GMOs`,
        `Balanced and complete: as a complete food for daily feeding to adult cats`,
        `Easy to chew: optimised kibble shape, specially designed for an adult cat's jaw size`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (38%, of which 23% chicken, 
                a natural source of taurine), maize, fresh chicken (10%), millet, 
                pork fat, dried sugar beet pulp (1.6%), chicken sauce, 
                fructo-oligosaccharides (0.67%), fish oil, potassium chloride`,

            additives: `Vitamin A (50,000 IU), vitamin D3 (1438 IU), vitamin E (124mg), 
                copper [as cupric sulphate pentahydrate] (7mg), iodine [as potassium iodide] (0.9mg), 
                manganese [as manganous sulphate monohydrate] (32mg), zinc [as zinc oxide] (80mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '35.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '1.9 %' },
        { name: 'ash', value: '6.7 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '1.1 %' },
        { name: 'omega-3 fats', value: '0.29 %' },
        { name: 'omega-6 fats', value: '2.8 %' },
        { name: 'taurine', value: '0.2 %' }
    ],

    feedingTitle: `IAMS Advanced Nutrition Adult Cat with Chicken is a complete food for adult cats.
                    Ensure fresh, clean drinking water is always available.`,

    feeding: [
        { kilo: '2kg', grams: '30 - 40g' },
        { kilo: '4kg', grams: '40 - 65g' },
        { kilo: '6kg', grams: '65 - 85g' },
        { kilo: '7kg', grams: '70 - 95g' }
    ]
}