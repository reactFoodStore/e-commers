import React from 'react';

const SecondSection = ({choicePackage, setChoicePackage, product}) => {

    return (
        <section>
            <p><b>{choicePackage.package}</b> / Price: <b>&pound;{choicePackage.price}</b></p>
            <div className='package-choice-container'>
                {product.choiceItem.map((choice, i) =>
                    <div key={i} className='package-choice' onClick={() => setChoicePackage(choice)}>
                        <kbd>package: {choice.package}</kbd>
                        <span>price: &pound;{choice.price}</span>
                    </div>
                )}
            </div>
        </section>
    );
}

export default SecondSection;
