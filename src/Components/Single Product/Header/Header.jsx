import React, { useState, useEffect } from "react";
import './header.css';
import "react-image-gallery/styles/css/image-gallery.css";
import ImageGallery from "react-image-gallery";
import SectionComponent from './SectionComponent';
import DivComponent from './DivComponent';
import SecondSection from './SecondSection';
import AddButton from './AddButton';

const Header = ({ product, currentRating, allRatings }) => {

    if (!product || !product.choiceItem) {
        return <p className="error-message">⚠ Грешка: Продуктът не е намерен!</p>;
    }

    const [choicePackage, setChoicePackage] = useState(product.choiceItem[0]);
    const [quantity, setQuantity] = useState(1);
    const [totalPrice, setTotalPrice] = useState(quantity * choicePackage.price);

    const images = product.pictures?.map((img) => ({
        original: img,
        thumbnail: `${img}?w=200&h=200&fit=crop`,
        width: 800, //точни размери
        height: 600,
        loading: "lazy" //да се премахне ако е дразнещо!!!
    })) || [];

    useEffect(() => {
        if (images.length > 0) {
            images.forEach(img => {
                const link = document.createElement("link");
                //link.rel = "preload";
                link.href = img.original;
                link.as = "image";
                link.type = "image/webp";
                document.head.appendChild(link);
            });
        }
    }, [images]);

    useEffect(() => {
        setChoicePackage(product.choiceItem[0]);
    }, [product]);

    useEffect(() => {
        if (!choicePackage || !choicePackage.price) return;

        const currPrice = choicePackage.price * 100;
        const result = ((quantity * currPrice) / 100).toFixed(2);
        if (result !== totalPrice) {
            setTotalPrice(result);
        }
    }, [choicePackage, quantity]);

    return (
        <header className='header'>
            <ImageGallery
                showThumbnails={true}
                slideInterval={4000}
                items={images}
                lazyLoad={true} // остави lazy loading активирано
            />
            <SectionComponent
                product={product}
                currentRating={currentRating}
                allRatings={allRatings}
            />

            <div className='product-price-section'>
                <SecondSection
                    choicePackage={choicePackage}
                    setChoicePackage={setChoicePackage}
                    product={product}
                />
                <DivComponent
                    quantity={quantity}
                    setQuantity={setQuantity}
                    totalPrice={totalPrice}
                />
                <AddButton
                    product={product}
                    choicePackage={choicePackage}
                    quantity={quantity}
                    totalPrice={totalPrice}
                />
            </div>
        </header>
    );
};

export default Header;


