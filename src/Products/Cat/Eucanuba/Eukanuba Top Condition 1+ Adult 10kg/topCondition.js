import { generatorID } from "@/Hooks/idGenerator"

export const topCondition = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Top Condition 1+ Adult',

    img: 'https://i.ibb.co/DfpM3LnM/Eukanuba-Top-Condition-1-Adult1.webp',

    pictures: [
        'https://i.ibb.co/DfpM3LnM/Eukanuba-Top-Condition-1-Adult1.webp',
        'https://i.ibb.co/LzVCFYH4/Eukanuba-Sterilised-Weight-Control-Adult1.webp',
        'https://i.ibb.co/cfgfM16/Eukanuba-Sterilised-Weight-Control-Adult3.webp',
        'https://i.ibb.co/7dBJ0sdF/Eukanuba-Sterilised-Weight-Control-Adult2.webp'
    ],

    title: `Complete dry food for adult cats, with a high content of animal protein from tasty chicken and turkey, 
                a source of essential omega fatty acids and enriched with antioxidants and fibre.`,

    choiceItem: [
        {
            package: '2kg',
            price: 17.19
        },
        {
            package: '10kg',
            price: 46.19
        },
        {
            package: "Economy Pack: 2 x 10kg",
            price: 90.69
        }
    ],

    description: [
        `Your cat needs to be fit and healthy to explore its territory. 
            This Eukanuba Top Condition 1+ Adult is formulated to provide your adult cat with all the vital nutrients it needs, 
            as well as offering a delicious flavour that no cat will be able to resist. 
            The meat-rich recipe contains chicken and turkey, both of which are high-quality sources of essential protein.`,
        `This Eukanuba Top Condition 1+ Adult dry cat food contains prebiotics and fibre to support healthy digestion, 
            as well as antioxidants to encourage a strong immune system. 
            The dry food acts as a source of omega fatty acids, which can contribute to healthy skin and glossy coat. 
            Dental cleaning is also supported, thanks to the special kibble shape.`,
    ],

    descriptionList: [
        `Balanced dry food for adult cats over 1 year old`,
        `For daily feeding: 100% complete and balanced, suitable as a complete food`,
        `91% animal protein: as a proportion of the total protein content, helping to support growth and maintenance of lean muscle`,
        `Meat-rich recipe: prepared with plenty of chicken and turkey`,
        `With antioxidants: to support a healthy immune system`,
        `Digestive function: contains prebiotics and fibre, helping to promote normal digestion`,
        `Healthy urinary tract: tailored magnesium content, with a special recipe to relieve the urinary tract`,
        `Enriched with fish oil: source of beneficial omega fatty acids, which can support healthy skin and coat`,
        `Teeth cleaning: special kibble shape to promote dental abrasion through chewing`,
        `Delicious flavour: well-accepted by many cats`,
        `Developed together with veterinarians`,
        `No GMOs, flavours or colours`
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (35%, incl. 21% chicken), 
                fresh chicken (20%), poultry fat, potato, white rice (9%), 
                brown rice (9%), dried sugar beet pulp (3%), chicken sauce, dried whole egg, 
                fructo-oligosaccharides (0.6%), fish oil (0.5%), dried brewer's yeast.`,

            additives: `Vitamin A (60,000 IU), vitamin D3 (1725 IU), vitamin E (249mg), 
                copper [as cupric-(II)-sulphate pentahydrate] (8mg), iodine [as potassium iodide] (1mg), 
                manganese [as manganous sulphate monohydrate] (35mg), zinc [as zinc oxide] (88mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '38.0 %' },
        { name: 'fat', value: '14.0 %' },
        { name: 'fibre', value: '1.7 %' },
        { name: 'ash', value: '7.1 %' },
        { name: 'calcium', value: '1.4 %' },
        { name: 'phosphorus', value: '1.1 %' },
        { name: 'omega-3 fats', value: '0.44 %' },
        { name: 'omega-6 fats', value: '2.8 %' },
        { name: 'taurine', value: '0.24 %' }
    ],

    feedingTitle: `Move your cat gradually onto an Eukanuba diet over a period of around 4 days. 
        Your cat may require more or less food depending on its age, temperament and activity levels. 
        Ensure fresh drinking water is always available. 
        The given recommended amounts are merely guidelines and may need to be adjusted depending on your cat's individual needs.`,

    feeding: [
        { kilo: '2kg', grams: '25 - 40g' },
        { kilo: '4kg', grams: '55 - 75g' },
        { kilo: '6kg', grams: '80 - 115g' },
        { kilo: '8kg', grams: '100 - 150g' },
        { kilo: '10kg', grams: '135 - 190g' },
    ]
}