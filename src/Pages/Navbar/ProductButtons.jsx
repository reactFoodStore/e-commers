import React from 'react';
import { FiPlusCircle } from "react-icons/fi";
import { FiMinusCircle } from "react-icons/fi";

const ProductButtons = ({ product, i, cart, setCart }) => {

    console.log(product);

    const handleDelete = (productIndex) => {
        const updatedCart = cart.filter((_, i) => i !== productIndex)
        setCart(updatedCart)
    }

    const decrementQuantity = (productIndex) => {

    }

    const incrementQuantity = (productIndex) => {

    }


    return (
        <div className="drawer-product-buttons">
            <div>
                <button className='increment-button'
                    disabled={product.quantity < 2 ? true : false}
                    onClick={() => decrementQuantity(i)}
                ><FiMinusCircle /></button>

                <b className="product-quantity-info">{product.quantity}</b>

                <button className='increment-button'
                    onClick={() => incrementQuantity(i)}
                ><FiPlusCircle /></button>
            </div>
            <button
                className="delete-product-button"
                onClick={() => handleDelete(i)}
            >
                Delete
            </button>
        </div>
    );
}

export default ProductButtons;
