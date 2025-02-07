import { useContext } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import DataContext from '@/context/DataContext';
import { notification } from 'antd';

const AddButton = ({ product, choicePackage, quantity, totalPrice }) => {
    const [api, contextHolder] = notification.useNotification();
    const { setCart } = useContext(DataContext)

    const openNotificationWithIcon = (type) => {
        api[type]({
            message: 'Cart',
            description: 'Product added.',
            duration:1.2
        });
    };

    const addToCart = () => {
        const newItem = {
            img: product.img,
            currentProduct: product.name,
            package: choicePackage,
            quantity: quantity,
            totalPrice: totalPrice
        }
        
        //проверка дали вече има такъв продукт в картата

        setCart(t => [...t, newItem])
        openNotificationWithIcon('success')
    }


    return (
        <>
            {contextHolder}
            <button
                className='add-button'
                onClick={addToCart}
                disabled={!product.inStock}
                style={{ backgroundColor: product.inStock ? "" : 'red' }}
            >
                {product.inStock ? 'Add to Cart' : 'Out ot stock'}
                <MdAddShoppingCart className='button-icon' />
            </button>


        </>
    );
}

export default AddButton;
