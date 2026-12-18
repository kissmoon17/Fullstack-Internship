import { useState } from "react";

function ProductCounter() {

    const [quantity, setQuantity] = useState(1);

    const price = 2500;

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const totalPrice = quantity * price;

    return (
        <div className="product-card">

            <h2>Motorcycle Riding Gloves</h2>

            <p>Price: Rs. {price}</p>

            <div className="quantity-control">

                <button onClick={decreaseQuantity}>
                    -
                </button>

                <span>{quantity}</span>

                <button onClick={increaseQuantity}>
                    +
                </button>

            </div>

            <h3>Total: Rs. {totalPrice}</h3>

            {quantity > 0 ? (
                <p>Product available</p>
            ) : (
                <p>Product unavailable</p>
            )}

            <button onClick={() => alert("Added to cart!")}>
                Add to Cart
            </button>

        </div>
    );
}

export default ProductCounter;