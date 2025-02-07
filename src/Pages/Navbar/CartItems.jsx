const CartItems = ({ cart, setCart, totalPrice }) => {

    const handleDelete = (productIndex) => {
        const updatedCart = cart.filter((_, i) => i !== productIndex)
        setCart(updatedCart)
    }

    return (
        <section>
            {cart.length ?
                cart.map((product, i) =>
                    <div key={i} className="drawer-div-product">
                        <div>
                            <img src={product.img} alt="product-img" width='50px' height='auto' />
                        </div>
                        <div>
                            <p>{product.currentProduct}</p>
                            <span>quantity: {product.quantity}/ x {product.package.package} </span>
                            <span>&pound;{product.totalPrice}</span>
                            <button
                                className="delete-product-button"
                                onClick={() => handleDelete(i)}
                            >
                                Delete
                            </button><hr />
                        </div>
                    </div>
                )
                :
                <p>No item on Cart</p>
            }
            {cart.length > 0 &&
                <p className="drawer-totalPrice-info">
                    Total price : &pound; <b>{totalPrice}</b>
                </p>
            }
        </section>
    );
}

export default CartItems;
