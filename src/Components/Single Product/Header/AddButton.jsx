import { useContext, useCallback } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import DataContext from '@/context/DataContext';
import { notification } from 'antd';
import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";

const AddButton = React.memo(({ product, choicePackage, quantity, totalPrice }) => {
    const [api, contextHolder] = notification.useNotification();
    const { cart, setCart } = useContext(DataContext);

    console.log(choicePackage);

    const openNotificationWithIcon = useCallback((type) => {
        api[type]({
            message: 'Cart',
            description: 'Product added.',
            duration: 1.2
        });
    }, [api]);

    const addToCart = useCallback(() => {
        const newItem = {
            id: product.id,
            img: product.img,
            currentProduct: product.name,
            package: choicePackage,
            quantity: quantity,
            totalPrice: totalPrice
        };

        let found = false;

        const updatedCart = cart.map((item) => {
            if (item.currentProduct === newItem.currentProduct) {
                if (item.package.package === newItem.package.package) {
                    found = true;
                    return {
                        ...item,
                        quantity: item.quantity + newItem.quantity,
                        totalPrice: (
                            (Math.round(parseFloat(item.totalPrice) * 100) +
                                Math.round(parseFloat(newItem.totalPrice) * 100)) / 100
                        ).toFixed(2)
                    };
                }
            }
            return item;
        });

        if (!found) {
            updatedCart.push(newItem);
        }

        setCart(updatedCart);
        openNotificationWithIcon('success');
    }, [cart, setCart, product, choicePackage, quantity, totalPrice, openNotificationWithIcon]);

    return (
        <>
            {contextHolder}
            <button
                className='add-button'
                onClick={addToCart}
                disabled={!product.inStock || !choicePackage.stock}
                style={{ backgroundColor: product.inStock ? choicePackage.stock? "" : 'red' : 'red' }}
            >
                {product.inStock ? choicePackage.stock ? 'Add to Cart' : 'Out of stock' : 'Out of stock'}
                <MdAddShoppingCart className='button-icon' />
            </button>
            <div className="delivery-info-text">
                <span><CiDeliveryTruck /></span>
                <p >  free delivery: 3-5 working days</p>
            </div>

        </>
    );
});

export default AddButton;

