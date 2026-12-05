import '../Styles/dryFood.css'
import { useEffect, useState, useContext } from "react";
import useLoadData from '@/Hooks/LoadData';
import TopProducts from "@/Pages/Home/Content/TopProducts";
import useResultWithRating from '@/Hooks/ResultWithRating';
import DataContex from '../context/DataContext'
import SingleTopProduct from './Home/Content/SingleTopProduct';
import { useParams } from 'react-router-dom';

const DryFood = () => {
    const { choiceToView, setChoiceToView, allCatProducts, allDogProducts } = useContext(DataContex)
    const { allProductRating, loadRating } = useLoadData()
    const { filteredResult } = useResultWithRating(1)
    const [product, setProduct] = useState(null)
    const type = useParams()

    useEffect(() => {
        loadRating()
    }, [])

    useEffect(() => {
        setProduct(() => {
            if (type.type === 'dog') {
                return filteredResult(allDogProducts)
            } else if (type.type === 'cat') {
                return filteredResult(allCatProducts)
            } else {
                return null
            }
        })
    }, [allProductRating, choiceToView, allCatProducts, allDogProducts, type.type]);

    return (
        <>
            <h3 className='dry-food-title'>Dry {choiceToView} food</h3>
            <div className='dry-food-container'>

                {product?.map((product) => {
                    const brand = product.name;
                    return product.types.map((item, index) => (
                        <SingleTopProduct
                            key={index}
                            brand={brand}
                            item={item}
                            setChoiceToView={setChoiceToView}
                            choice={choiceToView}
                            aria-hidden="false"
                        />
                    ));
                })}
            </div>
        </>

    );
}

export default DryFood;
