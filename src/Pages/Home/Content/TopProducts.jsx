import SingleTopProduct from './SingleTopProduct';
import Slider from "react-slick";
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
                aria-label="previous"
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
                aria-label="next"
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
                    {product?.slice(0, 7).map((product, index) => {
                        const brand = product.name;
                        return product.types.map((item) => (
                            <SingleTopProduct
                                key={index} 
                                brand={brand}
                                item={item}
                                setChoiceToView={setChoiceToView}
                                choice={choice}
                                aria-hidden="false"
                            />
                        ));
                    })}
                </Slider>
            </div>
        </div>
    );
};

export default TopProducts;
