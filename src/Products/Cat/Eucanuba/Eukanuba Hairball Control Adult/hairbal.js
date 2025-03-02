import { generatorID } from "@/Hooks/idGenerator"

export const hairbalControl = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Hairball Control Adult',

    img: 'https://i.ibb.co/bRHzm0ZF/Eukanuba-Hairball-Control-Adult-10kg.webp',

    pictures: [
        'https://i.ibb.co/bRHzm0ZF/Eukanuba-Hairball-Control-Adult-10kg.webp',
        'https://i.ibb.co/23RVxvYh/Eukanuba-Hairball-Control-Adult1.webp',
        'https://i.ibb.co/6cftt2Rd/Eukanuba-Hairball-Control-Adult2.webp',
        'https://i.ibb.co/yF88hsVW/Eukanuba-Hairball-Control-Adult3.webp'
    ],

    title: `Complete dry food for indoor adult cats, with an anti-hairball recipe rich in natural fibre and animal protein, 
             enriched with prebiotics and omega fatty-acids with no troublesome wheat.`,

    choiceItem: [
        {
            package: '2kg',
            price: 17.59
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
        `Indoor cats can often struggle to combat the build up of hairballs, particularly during a coat change,
            which can prove troublesome for the digestive system. 
            Eukanuba Hairball Control Adult has been specially developed to help support the movement of swallowed hairs through the digestive tract and prevent the formation of hairballs.`,
        `This Eukanuba Hairball Control Adult dry cat food is made with plenty of fresh chicken to provide a rich source of animal protein. 
            It is also enriched with fish oil as a source of beneficial omega fatty acids, which can help to support skin and coat. 
            The antioxidants in this  Eukanuba Hairball Control Adult contribute to a healthy immune system, 
            whilst the recipe is also tailored to support normal urinary tract health.`,
    ],

    descriptionList: [
        `Complete dry food for adult cats over 1 year old`,
        `Ideal for house cats: perfect for indoor cats prone to hairball build-up`,
        `Anti-hairball recipe: special mix of natural fibres that help to bind swallowed hairs and move them through the digestive tract`,
        `Rich in animal protein: 90% of the total protein content, to help support formation and maintenance of lean muscle`,
        `High meat content: made with plenty of fresh chicken`,
        `No wheat: suitable for cats with allergies or intolerances`,
        `With antioxidants: to support a healthy immune system`,
        `Regulates digestion: prebiotics such as FOS and fibre can support normal digestive function and a balanced intestinal flora`,
        `Supports the urinary tract: reduced magnesium content to relieve the urinary tract`,
        `Skin & coat: an optimum content of omega-3 and -6 fatty acids`,
        `Special kibble shape: can support dental care and promote abrasion of plaque and tartar`,
        `Developed together with vets`,
        `No flavours, colours or GMOs`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (33%, of which 20% chicken), 
            fresh chicken (20%), potato, white rice (8%), brown rice (8%), 
            dried sugar beet pulp (6%), cellulose powder (6%), poultry fat, 
            chicken sauce, dried whole egg, fish meal, fructo-oligosaccharides (0.63%),
            dried brewer's yeast, fish oil (0.38%), potassium chloride.`,

            additives: `Nutritional additives:
               Vitamin A (60,000 IU), vitamin D3 (1725 IU), vitamin E (249mg), 
               copper [as cupric-(II)-sulphate pentahydrate] (8mg), iodine [as potassium iodide] (1mg), 
               manganese [as manganous sulphate monohydrate] (35mg), zinc [as zinc oxide] (88mg)`
        },

    ],

    constituents: [
        { name: 'protein', value: '35.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '7.8 %' },
        { name: 'ash', value: '7.2 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '1.0 %' },
        { name: 'omega-3 fats', value: '0.45 %' },
        { name: 'omega-6 fats', value: '2.8 %' },
        { name: 'taurine', value: '0.23 %' }
    ],

    feedingTitle: `Move your cat onto a Eukanuba diet over a period of around 4 days. 
        Your cat may require more or less food depending on its age, temperament and activity levels. 
        Divided the recommended amounts between as many mealtimes as your cat prefers per day. 
        Ensure fresh drinking water is always available. 
        The given recommended amounts are merely guidelines and may vary depending on your cat's individual needs.`,

    feeding: [
        { kilo: '2kg', grams: '30 - 45g' },
        { kilo: '4kg', grams: '55 - 80g' },
        { kilo: '6kg', grams: '85 - 120g' },
        { kilo: '8kg', grams: '115 - 160g' },
        { kilo: '10kg', grams: '145 - 200g' },
    ]
}