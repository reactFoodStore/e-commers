import { useState } from "react";
import { fetchProducts } from './firebase';

const useLoadData = () => {
    const [currentRating, setCurrentRating] = useState(0)
    const [allRatings, setAllRatings] = useState([])
    const [reviews, setReviews] = useState([])
    const [allProductRating, setAllProductsRating] = useState([]) 


    const loadRating = async (name) => {
        try {
            const product = await fetchProducts()

            if (!product) return;

            const rating = Object.entries(product)
            setAllProductsRating(rating);
            //console.log(rating);  //всички продукти с рейтинги  

            const curProduct = rating.filter((item) => item[0] === name)
            //console.log(curProduct); //текущия продукт с рейтинги 

            if (curProduct[0] === undefined) return;


            const all = curProduct[0][1].Ratings;
            setAllRatings(all);
            //console.log(allRatings); //всички рейтинги на продукта    

            const curData = Object.entries(curProduct[0][1])
            //console.log(curData); //всички данни на продукта  

            const curReviews = curData[1][1]
            setReviews(curReviews);
            //console.log(reviews); //всички ревюта на продукта    


            setCurrentRating(curData[0][1])
            //console.log(currentRating); //текущия рейтинг на продукта   

        } catch (err) {
            console.log(err);
        }
    }

    return {
        currentRating,
        allRatings,
        loadRating,
        reviews,
        allProductRating
    }
}

export default useLoadData;


