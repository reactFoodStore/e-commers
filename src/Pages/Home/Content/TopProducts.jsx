import { Link } from 'react-router-dom';
import Slider from "react-slick";
import StarRatings from 'react-star-ratings';
import "slick-carousel/slick/slick.css";
import { GrPrevious } from "react-icons/gr";
import { GrNext } from "react-icons/gr";
import { useRef } from 'react';

const TopProducts = ({ title, product, setChoiceToView, choice }) => {
    const sliderRef = useRef(null);

    const CustomPrevArrow = (props) => {
        const { onClick } = props;
        return (
            <button
                className={'slick-arrow-prev'}
                onClick={onClick}
            >
                <GrPrevious />
            </button>
        );
    };

    const CustomNextArrow = (props) => {
        const { onClick } = props;
        return (
            <button
                className={'slick-arrow-next'}
                onClick={onClick}
            >
                <GrNext />
            </button>
        );
    };


    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        arrows: true,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };


    return (
        <div className='dog_hot_products'>
            {product ? <h3>{title}</h3> : null}
            <div className='carousel-container'>

                <Slider ref={sliderRef} {...settings}>
                    {product?.slice(0, 10).map((product) => {
                        const brand = product.name;
                        return product.types.map((item) => (
                            <div key={item.id} className='single-hot-product'>

                                <Link
                                    to={`/${brand}/${item.id}`}
                                    onClick={() => setChoiceToView(choice)}
                                >
                                    <p className='item-name'>{item.name}</p>
                                    <img src={item.img} alt="hot-product" loading='lazy' />
                                    <StarRatings
                                        rating={item.rating}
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
                        ));
                    })}
                </Slider>

            </div>
        </div>
    );
}

export default TopProducts;
