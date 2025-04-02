import React, { memo, useCallback } from 'react';


const SecondSection = ({ choicePackage, setChoicePackage, product }) => {

    const handleChoiceClick = useCallback(
        (choice) => () => setChoicePackage(choice),
        [setChoicePackage]
    );
    //console.log(product);

    return (
        <section>
            <p><b>{choicePackage.package}</b> / Price: <b>&pound;{choicePackage.price}</b></p>
            <div className='package-choice-container'>
                {product.choiceItem.map((choice, i) => (

                    <div
                        key={i}
                        className={`package-choice ${choicePackage.package === choice.package ? choicePackage.stock? 'current-choice':'current-choice-none' : ''}`}
                        onClick={handleChoiceClick(choice)}
                    >
                        <kbd>package: {choice.package}</kbd>
                        <span>price: &pound;{choice.price}</span>
                    </div>

                ))}
            </div>
        </section>
    );
}

export default memo(SecondSection);


