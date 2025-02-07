import { useState, useEffect, useContext } from "react";
import { BsCartCheck } from "react-icons/bs";
import { BsCart } from "react-icons/bs";
import DataContext from "@/context/DataContext";
import { Drawer } from 'antd';
import CartItems from "./CartItems";

const CartButton = () => {
    const [totalPrice, setTotalPrice] = useState('')
    const { cart, setCart } = useContext(DataContext)
    const [open, setOpen] = useState(false);
    const [placement, setPlacement] = useState('left');

    useEffect(() => {
        const price = cart.reduce((total, item) => {
            const itemPrice = Math.round(parseFloat(item.totalPrice) * 100);
            return total + (isNaN(itemPrice) ? 0 : itemPrice);
        }, 0) / 100;

        setTotalPrice(price.toFixed(2));
    }, [cart]);

    const showDrawer = () => {
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    };

    const handlePurchase = () => {
        setOpen(false);

        //логика за навигация към страница за покупка
    }


    return (
        <>
            <div className="cart-info" onClick={showDrawer} >
                {cart.length ? <BsCartCheck className="nav-cart-icon" /> : <BsCart className="nav-cart-icon" />}
                {cart.length > 0 && <p>{cart.length}</p>}
            </div>
            <Drawer
                title="Cart"
                placement={'right'}
                closable={false}
                onClose={onClose}
                open={open}
                key={placement}
            >
                <div className="drawer-cart-content">
                    <CartItems
                        cart={cart}
                        setCart={setCart}
                        totalPrice={totalPrice}
                    />
                    <div className="drawer-buttons-div">
                        <button onClick={onClose} className="close-drawer-button">Close</button>
                        {cart.length > 0 && <button className="purchase-drawer-button" onClick={handlePurchase}>Purchase</button>}
                    </div>
                </div>
            </Drawer>
        </>
    );
}

export default CartButton;
