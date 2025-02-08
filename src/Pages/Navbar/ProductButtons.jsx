import React from 'react';
import { FiPlusCircle } from "react-icons/fi";
import { FiMinusCircle } from "react-icons/fi";

const ProductButtons = ({ product, currIndex, cart, setCart }) => {
    console.log(cart);


    const handleDelete = (productIndex) => {
        const updatedCart = cart.filter((_, index) => index !== productIndex)
        setCart(updatedCart)
    }

    const updateQuantity = (productIndex, operation) => {
        const updatedCart = cart.map((item, index) => {
            if (index === productIndex) {
                const quantityChange = operation === "decrement" ? -1 : 1;
                const newQuantity = item.quantity + quantityChange;

                const newTotalPrice = (
                    (Math.round(parseFloat(item.totalPrice) * 100) +
                        (Math.round(parseFloat(item.totalPrice) * 100) / item.quantity * (operation === "decrement" ? -1 : 1))) / 100
                ).toFixed(2);

                return {
                    ...item,
                    quantity: newQuantity,
                    totalPrice: newTotalPrice
                };
            }
            return item; 
        });

        setCart(updatedCart);
    };


    return (
        <div className="drawer-product-buttons">
            <div>
                <button
                    className='increment-button'
                    disabled={product.quantity < 2 ? true : false}
                    onClick={() => updateQuantity(currIndex, "decrement")}
                >
                    <FiMinusCircle />
                </button>

                <b className="product-quantity-info">{product.quantity}</b>

                <button
                    className='increment-button'
                    onClick={() => updateQuantity(currIndex, "increment")}
                >
                    <FiPlusCircle />
                </button>

            </div>
            <button
                className="delete-product-button"
                onClick={() => handleDelete(currIndex)}
            >
                Delete
            </button>
        </div>
    );
}

export default ProductButtons;
