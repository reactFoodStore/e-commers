//import DogProducts from "@/Products/DogProduct";
import StarRatings from 'react-star-ratings';
import { useNavigate, useParams } from "react-router-dom";
import { useContext } from 'react';
import DataContext from '@/context/DataContext';
import xssProtect from '../../Utils/xssProtect';
import '@/Styles/productReview.css'

const SmallReviews = ({ reviews }) => {
    const { allDogProducts, allCatProducts, choiceToView } = useContext(DataContext);
    const navigate = useNavigate();
    const { id, brand } = useParams();

    const findProductBrand = () => {
        if (choiceToView === 'dog') {
            return allDogProducts.find(product => product.name === brand);
        } else {
            return allCatProducts.find(product => product.name === brand);
        }
        return null;
    };

    const productBrand = findProductBrand();

    if (!productBrand) {
        return <p className="error-message">⚠ Brand not found!</p>;
    }

    const product = productBrand.types?.find((t) => t.id == id);

    if (!product) {
        return <p className="error-message">⚠ Product not found!</p>;
    }

    const handleNavigate = () => {
        navigate(`/${productBrand.name}/${product.id}/reviews`, {
            state: { productData: reviews }
        });
    };

    return (
        <aside className='small-review'>
            <h3>Reviews</h3>
            {
                [...reviews].reverse().slice(0, 5).map((item, i) =>
                    <main key={i} className='section-single-review'>
                        <span>{item.date}</span><hr className='vertical-line' />
                        <span dangerouslySetInnerHTML={{ __html: xssProtect(item.name) }} />
                        <br />
                        <StarRatings
                            rating={item.rating}
                            starRatedColor="darkorange"
                            numberOfStars={5}
                            name='rating'
                            starDimension="0.7em"
                            starSpacing="0.3px"
                        />
                        <p dangerouslySetInnerHTML={{ __html: xssProtect(item.comment) }} />
                    </main>
                )
            }

            {reviews.length > 4 &&
                <span onClick={handleNavigate} className="navigation-review">
                    View all reviews for this product...
                </span>}
        </aside>
    );
};

export default SmallReviews;
