//https://www.zooplus.co.uk/shop/dogs/dry_dog_food/eukanuba/puppy_junior/13146?activeVariant=13146.21

import { generatorID } from "@/Hooks/idGenerator"
import frontPic from './Eukanuba Puppy Large Breed - Chicken.webp'
import pic2 from './Eukanuba Puppy Large Breed - Chicken1.webp'
import pic3 from './Eukanuba Puppy Large Breed - Chicken2.webp'
import pic4 from './Eukanuba Puppy Large Breed - Chicken3.webp'


export const puppyLarge = {
    id: generatorID(),

    inStock: true,

    name: 'Eukanuba Puppy Large Breed - Chicken',

    img: frontPic,

    pictures: [frontPic, pic2, pic3, pic4],

    title: `Help your large or giant breed puppy grow into a healthy adult, with this dry food rich in energy and nutrients, 
            specially tailored to meet nutritional needs at this vital stage of life.`,

    choiceItem: [
        {
            package: "15kg",
            price: 41.59
        },
        {
            package: "Economy Pack: 2 x 15kg",
            price: 81.59
        }
    ],

    description: [
        `This Eukanuba Puppy Large Breed Chicken has been specially developed by experts and is recommended by breeds, 
            with a unique recipe formulated to meet the individual nutritional needs of large breed dogs at this vital stage in their life. 
            It is ideal for large breeds and giant breeds between 1-14 months, rich in poultry and with 20% fresh chicken. 
            It is a tasty meal rich in high-quality animal protein and with a range of natural nutrients for healthy development of muscles, 
            bones and organ function.`,
        `The DHA in Eukanuba Puppy Large Breed Chicken supports brain function and learning ability, 
            with vitamins A and E to ensure a healthy immune system develops. 
            The 6-edged kibble pieces combine with DentaDefense formula ensure clean teeth and healthy mouth. 
            Calcium can also help to develop strong bones. Eukanuba Puppy Large Breed Chicken is rich in valuable fibres and prebiotics FOS and MOS, 
            which regulate gut flora and balanced digestion, for the best use of nutrients in food.`,
    ],

    descriptionList: [
        `Balanced puppy food for large breeds (25-40kg adult weight) or giant breeds (>40kg adult weight) at 1-14 months`,
        `Life Stage recipe: tailored recipe that is ideal for this life stage of your dog`,
        `Healthy growth: a unique combination of invigorating nutrients that ensure optimum development of muscles, skeleton and organ function`,
        `Developed by experts: recipe designed by nutritional experts and veterinarians, and recommended by breeders`,
        `High meat content: around 35% poultry, rich in high-quality animal protein`,
        `20% fresh chicken: easy to digest and particularly delicious`,
        `Balanced digestion: with a specially tailored mix of fibres, including sugar beet pulp and prebiotics FOS and MOS, for optimum nutritional intake`,
        `Healthy teeth & mouth: thanks to a 6-edged kibble shape and DentaDefense formula`,
        `Reliable: this food has undergone more than 120 quality checks`,
        `Top producer: Eukanuba have been recognised for their research and development in high-quality pet nutrition and guarantee the use of the best ingredients`
    ],

    ingredients: [
        {
            ingredients: `Ingredients:<br>
                Fresh chicken (20%), dried chicken and turkey (15% including 9% chicken), maize grits, maize, wheat, fish meal, rice, barley,
                poultry fat, chicken sauce, dried whole egg, dried sugar beet pulp (2.3%), minerals, fish oil, fish digest, brewer's yeast, 
                fructooligosaccharide (0.24%), mannanoligosaccharide.`,

            additives: `Vitamins:
                Vitamin A (46,758 IU), vitamin C (58mg), vitamin D3 (1552 IU), vitamin E (259mg), beta-carotene (5.1mg).
                Trace elements:
                Cuprous sulphate pentahydrate (13mg), potassium iodide (2.6mg), ferrous sulphate monohydrate (68mg), manganous sulphate monohydrate (39mg), zinc oxide (114mg).
                Antioxidants:
                Natural tocopherol extracts from plant oil (106mg).
                Flavourings:
                Organic rosemary extract (51mg), tea extract (26mg), Yucca extract (250mg).`
        },

    ],

    constituents: [
        { name: 'protein', value: '26.5 %' },
        { name: 'fat', value: '14.5 %' },
        { name: 'fibre', value: '1.6 %' },
        { name: 'ash', value: '5.1 %' },
        { name: 'calcium', value: '0.85 %' },
        { name: 'phosphorus', value: '0.7 %' },
        { name: 'omega-3 fats', value: '0.71 %' },
        { name: 'omega-6 fats', value: '2.9 %' }
    ],

    feedingTitle: `In order to make the switch to Eukanuba Puppy Large Breed Chicken easier for your dog, 
        best would be to make the transition gradually, in 4 days. We recommend feeding your dog 2 times a day. 
        You should divide the total recommended feeding amount by the number of times you feed your pet per day, 
        depending on your dog's age, activity and temperament these amount can vary. Please make sure to always provide plenty of fresh water for your dog.`,

    feeding: false // have to create table on the url page
}