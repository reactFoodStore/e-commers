import { generatorID } from "@/Hooks/idGenerator"

export const iamsFresh = {
    id: generatorID(),

    inStock: true,

    name: 'IAMS Nutrition Kitten with Fresh Chicken',

    img: 'https://i.ibb.co/35vCrLy7/IAMS-Advanced-Nutrition-Kitten-with-Fresh-Chicken-2-x-3-kg.webp',

    pictures: [
        'https://i.ibb.co/35vCrLy7/IAMS-Advanced-Nutrition-Kitten-with-Fresh-Chicken-2-x-3-kg.webp',
        'https://i.ibb.co/RGsM8zR0/IAMS-Advanced-Nutrition-Kitten-with-Fresh-Chicken1.webp',
        'https://i.ibb.co/gM8NGg33/IAMS-Advanced-Nutrition-Kitten-with-Fresh-Chicken2.webp',
        'https://i.ibb.co/67dw0wX6/IAMS-Advanced-Nutrition-Kitten-with-Fresh-Chicken3.webp',
        'https://i.ibb.co/ds3gWWkN/IAMS-Advanced-Nutrition-Kitten-with-Fresh-Chicken4.webp',
        'https://i.ibb.co/qFWqcdDc/IAMS-Advanced-Nutrition-Adult-Cat-with-Chicken6.webp'
    ],

    title: `Nutritious dry food for young cats in the growth phase, 
        with a highly-digestible recipe rich in fresh chicken combined with prebiotics and omega fatty acids, 
        also suitable for pregnant cats.`,

    choiceItem: [
        {
            package: '3kg',
            price: 13.12
        },
        {
            package: '10kg',
            price: 32.39
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 63.19
        }
    ],

    description: [
        `This premium quality IAMS Advanced Nutrition Kitten with Fresh Chicken offers your cat the best possible start in life.
            The balanced dry food is specially tailored to the nutritional needs of kittens. 
            It is made with highly-digestible ingredients, including delicious chicken and a mix of beneficial nutrients.`,
        `IAMS Advanced Nutrition Kitten with Fresh Chicken provides your young cat with animal protein, 
            which is essential for maintaining muscle mass, as well as offering prebiotics and omega fatty acids. 
            It is a complete cat food free from wheat, as well as containing no fillers, colours or flavours. 
            The recipe is also suitable for pregnant and nursing mothers`,
    ],

    descriptionList: [
        `Balanced food especially for young kittens and junior cats aged 1-12 months`,
        `Also suitable for pregnant or lactating mother cats`,
        `Ideal for the growth phase: with essential minerals and vitamins, developed for optimum development in kittens`,
        `With chicken & turkey: rich in poultry, with fresh meat, to provide high-quality protein (91% animal protein of the total protein content)`,
        `With omega fatty acids: to support skin and coat`,
        `Prebiotics: to support healthy digestive function`,
        `For the immune system: complex of antioxidants with vitamin E to support the immune system`,
        `Contains taurine: essential amino acid for cats, to support healthy vision`,
        `Highly-digestible: with high-quality ingredients such as chicken and rice, for easy nutrient intake`,
        `Good digestibility: free from wheat and artificial additives such as colours and flavours, with no GMOs`,
        `No fillers`,
        `Complete, balanced food: recipe with all essential nutrients for daily care`,
        `Delicious flavour: tasty recipe, well-accepted`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and -turkey (38%, of which 23% chicken, a natural source of taurine),
                maize, fresh chicken (15%), pork fat, rice, dried sugar beet pulp (2.4%), sunflower oil, 
                chicken sauce, fish oil, fish meal, fructo-oligosaccharides (0.5%), dried brewer's yeast, potassium chloride.`,

            additives: `Vitamin A (55,200 IU), vitamin D3 (1587 IU), vitamin E (137mg), 
                copper [as cupric sulphate pentahydrate] (9.5mg), iodine [as potassium iodide] (1.2mg), 
                manganese [as manganous sulphate monohydrate] (43mg), zinc [as zinc oxide] (109mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '37.0 %' },
        { name: 'fat', value: '21.0 %' },
        { name: 'fibre', value: '1.4 %' },
        { name: 'ash', value: '7.5 %' },
        { name: 'calcium', value: '1.7 %' },
        { name: 'phosphorus', value: '1.2 %' },
        { name: 'omega-3 fats', value: '0.55 %' },
        { name: 'omega-6 fats', value: '2.8 %' },
        { name: 'taurine', value: '0.22 %' },
        { name: 'moisture', value: '8.0 %' }
    ],

    feedingTitle: `IAMS Advanced Nutrition Kitten with Fresh Chicken is a complete food for kittens.`,

    feeding: [
        { kilo: '1kg', grams: '5 - 25g' },
        { kilo: '3kg', grams: '30 - 75g' },
        { kilo: '4kg', grams: '40 - 70g' },
    ]
}
