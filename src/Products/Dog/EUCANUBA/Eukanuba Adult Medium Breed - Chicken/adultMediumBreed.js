//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/adult/13461?activeVariant=13461.30

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Eukanuba Adult Medium Breed - Chicken.webp'
import pic2 from './Eukanuba Adult Medium Breed - Chicken1.webp'
import pic3 from './Eukanuba Adult Medium Breed - Chicken2.webp'
import pic4 from './Eukanuba Adult Medium Breed - Chicken3.webp'

export const adultMediumBreed = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Adult Medium Breed - Chicken',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4],

    title: `Delicious dry food made with fresh chicken, tailored to the needs of medium breed adult dogs, 
    with high-quality protein, antioxidants, omega fatty acids and L-carnitine, in a hexagonal kibble shape.`,

    choiceItem: [
        {
            package: '3kg',
            price: 10.39
        },
        {
            package: "15kg",
            price: 37.99
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 74.39
        }
    ],

    description: [
        `Every day is an adventure full of action, play and fun, so no wonder your dog has an appetite when it comes to meal times!
           This Eukanuba Adult Medium Breed - Chicken not only provides your dog will all the essential nutrients it needs, but can also help to ensure it is well-prepared for every single day.`,
        `The Eukanuba Adult Medium Breed - Chicken dry food contains plenty of fresh chicken for delicious flavour and high-quality protein. 
          It provides your dog with beneficial omega fatty acids, to help support skin and coat health, 
          as well as antioxidants for healthy immune system function. A mix of prebiotics and fibre can help to support digestion.
          This kibble also cares for your dog's dental health, with a special hexagonal kibble that helps to clean teeth as your dog chews.`,
    ],

    descriptionList: [
        `Premium dry food for medium breed adult dogs between 1 - 7 years old`,
        `Balanced recipe: complete and tailored to the needs of medium breed adult dogs (10 - 25 kg)`,
        `Recipe with fresh chicken: delicious and rich in high-quality animal protein`,
        `With beet pulp and prebiotics: tailored fibre mix can help to support healthy digestion`,
        `Skin and coat: with natural sources of omega-3 and -6 fatty acids, to help maintain healthy skin and coat`,
        `Immune system strength: contains antioxidants (vitamins C and E) to help contribute to healthy immune system function`,
        `DentaDefense system: specially-shaped hexagonal kibble to support teeth cleaning through mechanical abrasion`,
        `Source of L-carnitine`,
        `Without artificial colours and flavours`,
        `In a resealable pouch`,
    ],

    ingredients: [
        {
            ingredients: `Dried chicken and turkey (23% including 14% chicken, a natural source of glucosamine, chondroitin sulphate and taurine), 
            fresh chicken (17%), corn, wheat, poultry fat, barley, millet, oats, dried beet pulp (3%), chicken gravy, 
            fish meal (a natural source of omega-3 fatty acids), minerals (including 0.34% sodium hexametaphosphate), dried whole egg, 
            fructo-oligosaccharides (0.25%, a natural prebiotic).`,

            additives: `Nutritional additives:
            Vitamin A (47,749 IU), vitamin C (60mg), vitamin D3 (1584 IU), vitamin E (265mg), beta-carotene (5.2mg), L-carnitine (50mg), copper (9mg), iodine (1.1mg), manganese (4mg), zinc (100mg), selenium (0.01mg).
            Antioxidants:
            Tocopherol extracts from plant oil (86mg).
            Flavourings:
            Organic rosemary extract (46mg), tea extract (23mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '27.0 %' },
        { name: 'fat', value: '15.0 %' },
        { name: 'fibre', value: '2.1 %' },
        { name: 'ash', value: '6.2 %' },
        { name: 'calcium', value: '1.3 %' },
        { name: 'phosphorus', value: '1.09 %' },
        { name: 'omega-3 fats', value: '0.39 %' },
        { name: 'omega-6 fats', value: '3.25 %' }
    ],

    feedingTitle: `These feeding recommendations are merely guidelines and may need to be altered to help your dog maintain an ideal bodyweight.
     Switch your dog's food gradually over 4 days. We recommend dividing the recommended amounts between 2 meals per day. 
     You may need to adapt these amounts depending on your dog's age, temperament and activity levels.`,

    feeding: [
        { kilo: '8kg', grams: '110 - 120g' },
        { kilo: '15kg', grams: '165 - 185g' },
        { kilo: '25kg', grams: '230 - 260g' },
        { kilo: '30kg', grams: '260 - 290g' }
    ]
}