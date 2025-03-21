import StarRatings from 'react-star-ratings';
import { Link } from 'react-router-dom';

const SingleTopProduct = ({ brand,
    item, setChoiceToView,
    choice, rating
}) => {
    return (
        <div className='single-hot-product'>

            <Link
                to={`/${brand}/${item.id}`}
                onClick={() => setChoiceToView && setChoiceToView(choice)}
            >
                <p className='item-name'>{item.name.slice(0, 21)}...</p>
                <img src={item.img} alt="hot-product" loading='lazy' />
                <StarRatings
                    rating={item.rating ? item.rating : rating}
                    starRatedColor="darkorange"
                    numberOfStars={5}
                    name='rating'
                    starDimension="0.7em"
                    starSpacing="1px"
                />
                <small style={{ color: item.inStock ? 'green' : 'red' }}>
                    {item.inStock ? 'In stock ✔' : 'Out of order ✖'}
                </small>
                <small>Free delivery</small>
                <small>Price: &pound; <b>{item.choiceItem[0].price}</b></small>
            </Link>

        </div>
    );
}

export default SingleTopProduct;
