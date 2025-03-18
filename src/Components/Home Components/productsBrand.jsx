import { useState, useContext } from "react";
import '@/Styles/productsBrand.css';
import HeadComponent from "./HeadComponent";
import ResponseButtons from "./ResponseButtons";
import DataContext from "@/context/DataContext";

const ProductsBrand = () => {

    const [classNameDog, setClassNameDog] = useState('hidden-brand-dog');
    const [classNameCat, setClassNameCat] = useState('hidden-brand-cat');
    const { allDogProducts, allCatProducts, setChoiceToView, choiceToView } = useContext(DataContext)
    
    const handleClassChange = (pet) => {
        if (pet === "dog" || pet === 'cat') {
            if (pet !== choiceToView) {
                setChoiceToView(pet);
            }
            setClassNameCat("hidden-brand-cat");
            setClassNameDog("hidden-brand-dog");
        } else if (pet === 'class dog') {
            setClassNameCat("hidden-brand-cat");
            setClassNameDog(prevClass => prevClass.includes("active") ? "hidden-brand-dog" : "hidden-brand-dog active");
        } else if (pet === 'class cat') {
            setClassNameDog("hidden-brand-dog");
            setClassNameCat(prevClass => prevClass.includes("active") ? "hidden-brand-cat" : "hidden-brand-cat active");
        }
    };


    return (
        <>
            <HeadComponent
                allCatProducts={allCatProducts}
                allDogProducts={allDogProducts}
                handleClassChange={handleClassChange}
            />

            <ResponseButtons
                allCatProducts={allCatProducts}
                allDogProducts={allDogProducts}
                handleClassChange={handleClassChange}
                classNameDog={classNameDog}
                classNameCat={classNameCat}
            />
        </>
    );
}

export default ProductsBrand;


