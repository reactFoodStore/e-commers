//import DogProducts from "@/Products/DogProduct";
import StarRatings from 'react-star-ratings';
import { useNavigate, useParams } from "react-router-dom";
import { useContext } from 'react';
import DataContext from '@/context/DataContext';

const SmallReviews = ({ reviews }) => {
    const {allDogProducts} = useContext(DataContext)
    const navigate = useNavigate();
    const { id, brand } = useParams();
    const productBrand = allDogProducts.find((product) => product.name === brand);
    const product = productBrand.types.find((t) => t.id == id);

    const handleNavigate = () => {
        navigate(`/${productBrand.name}/${product.id}/reviews`, {
            state: { productData: reviews }
        })
    }

    return (
        <aside className='small-review'>
            <h3>Reviews</h3>
            {
                [...reviews].reverse().slice(0, 5).map((item, i) =>
                    <main key={i} className='section-single-review'>
                        <span>{item.date}</span><hr className='vertical-line' />
                        <span>{item.name}</span>
                        <br /><StarRatings
                            rating={item.rating}
                            starRatedColor="darkorange"
                            numberOfStars={5}
                            name='rating'
                            starDimension="0.7em"
                            starSpacing="0.3px"
                        />
                        <p>{item.comment}</p>
                    </main>
                )
            }
            {reviews.length > 4 &&
                <span
                    onClick={handleNavigate}
                    className="navigation-review"
                >
                    View all reviews for this product...
                </span>}
        </aside>
    );
}

export default SmallReviews;
