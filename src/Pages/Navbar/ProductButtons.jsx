import React from 'react';
import { FiPlusCircle } from "react-icons/fi";
import { FiMinusCircle } from "react-icons/fi";

const ProductButtons = ({ product, currIndex, cart, setCart }) => {
console.log(cart);


    const handleDelete = (productIndex) => {
        const updatedCart = cart.filter((_, index) => index !== productIndex)
        setCart(updatedCart)
    }

    const decrementQuantity = (productIndex) => {
      
        const updatedCart = cart.map((item, index) => {
            if (index === productIndex) {
                return {
                    ...item,
                    quantity: item.quantity - 1,
                    totalPrice: ((
                        (Math.round(parseFloat(item.totalPrice) * 100)) -
                        (Math.round(parseFloat(item.totalPrice) * 100) / item.quantity)) / 100).toFixed(2)
                }
            }
            return item;
        })

        setCart(updatedCart)
    }

    const incrementQuantity = (productIndex) => {
        const updatedCart = cart.map((item, index) => {
            if (index === productIndex) {
                return {
                    ...item,
                    quantity: item.quantity + 1,
                    totalPrice: ((
                        (Math.round(parseFloat(item.totalPrice) * 100)) +
                        (Math.round(parseFloat(item.totalPrice) * 100) / item.quantity)) / 100).toFixed(2)
                }
            }
            return item;
        })

        setCart(updatedCart)
    }


    return (
        <div className="drawer-product-buttons">
            <div>
                <button className='increment-button'
                    disabled={product.quantity < 2 ? true : false}
                    onClick={() => decrementQuantity(currIndex)}
                ><FiMinusCircle /></button>

                <b className="product-quantity-info">{product.quantity}</b>

                <button className='increment-button'
                    onClick={() => incrementQuantity(currIndex)}
                ><FiPlusCircle /></button>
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
