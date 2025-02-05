import React from 'react';

const DivComponent = ({quantity, setQuantity, totalPrice}) => {

    return (
        <div className='total-price-div'>
            <fieldset className='quantity-buttons'>
                <legend>Quantity</legend>
                <button
                    disabled={quantity > 1 ? false : true}
                    onClick={() => setQuantity(t => t - 1)}
                >➖</button>

                <b>{quantity}</b>

                <button onClick={() => setQuantity(t => t + 1)}>➕</button>
            </fieldset>

            <p className='total-price-message'>Total price: &pound; <b>{totalPrice}</b></p>
        </div>
    );
}

export default DivComponent;
