import { useState } from 'react';
import { Link } from "react-router-dom";
import ComponentPopover from './Popover';

const HeadComponent = ({ allDogProducts, allCatProducts, handleClassChange }) => {
    const [visiblePopover, setVisiblePopover] = useState(null);

    const handleVisibleChange = (type, isVisible) => {
        if (!isVisible) {
            setVisiblePopover(null);
        } else {
            setVisiblePopover(type);
        }
    };

    const handleLinkClick = () => {
        setVisiblePopover(null); // Скрива Popover след клик
    };

    const content = (products, type) => (
        <div className='popover-content'>
            {products.map((item, i) => (

                <Link
                    key={i}
                    to={`/${item.name}`}
                    aria-label="Product brand"
                    onClick={() => {
                        handleClassChange(type);
                        handleLinkClick();
                    }}
                >
                    {item.name}
                </Link>

            ))}
        </div>
    );

    return (
        <section className='product-navigation-tab'>
           
            <ComponentPopover
                cont={content(allCatProducts, 'cat')}
                oppen={visiblePopover === 'cat'}
                onOpen={(isVisible) => handleVisibleChange('cat', isVisible)}
                title={'Cat products'}
            />

            <ComponentPopover
                cont={content(allDogProducts, 'dog')}
                oppen={visiblePopover === 'dog'}
                onOpen={(isVisible) => handleVisibleChange('dog', isVisible)}
                title={'Dog products'}
            />

            <div className="after-div-brand">
                <p onClick={() => handleClassChange('class dog')}>Dog food</p>
                <p onClick={() => handleClassChange('class cat')}>Cat food</p>
            </div>
        </section>
    );
}

export default HeadComponent;

