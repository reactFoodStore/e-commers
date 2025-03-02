import { generatorID } from "@/Hooks/idGenerator"

export const sterilized = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Sterilised/Weight Control Adult',

    img: 'https://i.ibb.co/RkZnjtsC/Eukanuba-Sterilisedv-Weight-Control-Adult-10-kg.webp',

    pictures: [
        'https://i.ibb.co/RkZnjtsC/Eukanuba-Sterilisedv-Weight-Control-Adult-10-kg.webp',
        'https://i.ibb.co/LzVCFYH4/Eukanuba-Sterilised-Weight-Control-Adult1.webp',
        'https://i.ibb.co/7dBJ0sdF/Eukanuba-Sterilised-Weight-Control-Adult2.webp',
        'https://i.ibb.co/cfgfM16/Eukanuba-Sterilised-Weight-Control-Adult3.webp'
    ],

    title: `Balanced dry food for sterilised and overweight cats, 
        a reduced-fat kibble rich in chicken and offering plenty of animal protein, 
        helping to support digestion with a wheat-free recipe.`,

    choiceItem: [
        {
            package: '2kg',
            price: 17.69
        },
        {
            package: '10kg',
            price: 47.59
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 93.49
        }
    ],

    description: [
        `Sterilised and castrated indoor cats can be particularly prone to weight gain and may require a 
            little extra help with controlling their bodyweight. 
            This Eukanuba Sterilised/Weight Control Adult has been perfectly tailored to meet the needs of overweight sterilised cats.
            The kibble has a reduced fat content and helps to make weight management easier.`,
        `The balanced recipe of this Eukanuba Sterilised/Weight Control Adult is rich in animal protein,
            which can help to support lean muscle mass maintenance. 
            It also contains prebiotics and fibre to promote normal digestion.
            Omega fatty acids can also contribute to skin and coat health. 
            Eukanuba Sterilised/Weight Control Adult provides your cat with essential antioxidants, 
            which help to support a healthy immune system.`,
    ],

    descriptionList: [
        `Tailored dry food for adult cats over 1 year old`,
        `Complete and balanced: suitable as a complete daily food`,
        `Weight management: reduced fat content to support weight control, suitable for long-lasting weight loss and to help maintain an ideal weight`,
        `86% animal protein: as a proportion of the total protein content, helping to build and maintain lean muscle`,
        `With chicken: delicious source of high-quality protein`,
        `Supports the immune system: antioxidants from vitamin E boost normal immune system function`,
        `With prebiotics and fibre: can support healthy digestion and a balanced intestinal flora`,
        `Tailored magnesium content: to support a healthy urinary tract`,
        `With omega fatty-acids: for healthy skin and glossy coat`,
        `No wheat: suitable for cats with allergies or intolerances`,
        `Teeth & bones: contains essential minerals and a special kibble shape to promote dental abrasion to remove plaque and tartar`,
        `Developed together with vets`,
        `No GMOs, flavours or colours`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (33%, of which 18% chicken), fresh chicken (20%),
                potato, white rice (10%), brown rice (10%), dried apple pomace, 
                dried sugar beet pulp (6%), poultry fat, chicken sauce, dried whole egg, 
                fructo-oligosaccharides (0.63%), dried brewer's yeast, potassium chloride.`,

            additives: `Vitamin A (60,000 IU), vitamin D3 (1725 IU), vitamin E (249mg), 
                L-carnitine (100mg), copper [as cupric-(II)-sulphate pentahydrate] (8mg), 
                iodine [as potassium iodide] (1mg), manganese [as manganous sulphate monohydrate] (35mg), 
                zinc [as zinc oxide] (88mg).

`
        },

    ],

    constituents: [
        { name: 'protein', value: '33.0 %' },
        { name: 'fat', value: '13.0 %' },
        { name: 'fibre', value: '4.3 %' },
        { name: 'ash', value: '7.3 %' },
        { name: 'calcium', value: '1.2 %' },
        { name: 'phosphorus', value: '1.0 %' },
        { name: 'omega-3 fats', value: '0.3 %' },
        { name: 'omega-6 fats', value: '2.2 %' },
        { name: 'taurine', value: '0.23 %' }
    ],

    feedingTitle: `Move your cat onto an Eukanuba diet gradually over a period of around 4 days. 
        Your cat may require more or less food depending on its age, temperament and activity levels. 
        Divide the daily feeding recommendation between the number of meals your cat is given per day. 
        Ensure fresh drinking water is always available. 
        The recommended amounts are merely guidelines and should be adapted to meet your cat's individual needs.`,

    feeding: [
        { kilo: '2kg', grams: '30 - 45g' },
        { kilo: '4kg', grams: '60 - 80g' },
        { kilo: '6kg', grams: '85 - 120g' },
        { kilo: '8kg', grams: '115 - 160g' },
        { kilo: '10kg', grams: '145 - 205g' },
    ]
}