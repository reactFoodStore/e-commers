import Marquee from "react-fast-marquee";
import { useEffect, useState } from "react";
import useLoadData from '@/Hooks/LoadData';
import TopProducts from "@/Pages/Home/Content/TopProducts";
import useResultWithRating from '@/Hooks/ResultWithRating';

const RestProducts = ({ choiceToView, setChoiceToView, allDogProducts, allCatProducts }) => {
    const { allProductRating, loadRating } = useLoadData()
    const { filteredResult } = useResultWithRating()
    const [dogHotProducts, setDogHotProducts] = useState(null)
    const [catHotProducts, setCatHotProducts] = useState(null)

    useEffect(() => {
        loadRating()
    }, [])

    useEffect(() => {

        setDogHotProducts(filteredResult(allDogProducts));
        setCatHotProducts(filteredResult(allCatProducts));

    }, [allProductRating]);

    return (
        <div className='rest-produscts'>

            <TopProducts
                title={"You may want to see. "}
                product={choiceToView === 'dog' ? dogHotProducts : catHotProducts}
                direction={'left'}
                setChoiceToView={setChoiceToView}
                choice={choiceToView}
            />

        </div>
    );
}

export default RestProducts;
