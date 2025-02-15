import ProductButtons from "./ProductButtons"

const CartItems = ({ cart, setCart, totalPrice }) => {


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
                            <span>package: {product.package.package} </span>
                            <span>&pound;{product.totalPrice}</span>
                            <ProductButtons
                                product={product}
                                currIndex={i}
                                cart={cart}
                                setCart={setCart}
                            />
                            <hr />
                        </div>
                    </div>
                )
                :
                <p>The cart is empty !</p>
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
