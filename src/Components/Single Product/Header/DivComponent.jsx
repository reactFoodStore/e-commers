import React, { memo, useCallback } from 'react';

const DivComponent = ({ quantity, setQuantity, totalPrice }) => {
    const decrement = useCallback(() => setQuantity(t => t - 1), [setQuantity]);
    const increment = useCallback(() => setQuantity(t => t + 1), [setQuantity]);

    return (
        <div className='total-price-div'>
            <fieldset className='quantity-buttons'>
                <legend>Quantity</legend>
                <button disabled={quantity <= 1} onClick={decrement}>➖</button>
                <b>{quantity}</b>
                <button onClick={increment}>➕</button>
            </fieldset>

            <p className='total-price-message'>Total price: &pound; <b>{totalPrice}</b></p>
        </div>
    );
}

export default memo(DivComponent);

