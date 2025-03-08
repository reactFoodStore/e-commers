import { Link } from 'react-router-dom';
import Marquee from "react-fast-marquee";
import StarRatings from 'react-star-ratings';

const TopProducts = ({
    title,product,direction, setChoiceToView, choice
}) => {
    
    return (
        <div className='dog_hot_products'>
            {product ? <h3>{title}</h3> : null}

            <Marquee
                speed={30}
                pauseOnHover
                autoFill
                direction={direction}
            >
                {
                    product?.slice(0, 4).map((product) => {
                        const brand = product.name
                        return product.types.map((item) => {
                            return (
                                <Link
                                    to={`/${brand}/${item.id}`}
                                    key={item.id}
                                    className='single-hot-product'
                                    onClick={() => setChoiceToView(choice)}
                                >
                                    <p>{item.name}</p>
                                    <img src={item.img} alt="hot-product" loading='lazy' />
                                    <StarRatings
                                        rating={item.rating}
                                        starRatedColor="darkorange"
                                        numberOfStars={5}
                                        name='rating'
                                        starDimension="1.1em"
                                        starSpacing="1px"
                                    />
                                    <span>Price: &pound;{item.choiceItem[0].price}</span>

                                </Link>
                            )
                        })
                    })
                }
            </Marquee>
        </div>
    );
}

export default TopProducts;
