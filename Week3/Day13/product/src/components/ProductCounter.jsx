import { useState } from "react";

function ProductCounter() {
    const [quantity, setQuantity] = useState(1);
    const price = 2500;
    const increaseQuantity = () => setQuantity((current) => current + 1);
    const decreaseQuantity = () => setQuantity((current) => Math.max(1, current - 1));
    const totalPrice = quantity * price;

    return (
        <article className="product-card">
            <div className="product-visual">
                <span className="product-tag">Bestseller</span>
                <img
                    src="https://shop.bikeexif.com/cdn/shop/files/el-chapo-yellow5.jpg?v=1755777048&width=713"
                    alt="Yellow motorcycle riding glove"
                />
            </div>

            <div className="product-info">
                <div className="product-heading">
                    <div>
                        <span className="product-kicker">Protective wear</span>
                        <h2>Yellow Motorcycle Riding Glove</h2>
                    </div>
                    <span className="availability">
                        <span aria-hidden="true" />
                        In stock
                    </span>
                </div>

                <p className="product-description">
                    Reinforced palm grip, breathable mesh, and a secure cuff
                    for confident control in every season.
                </p>

                <div className="price-row">
                    <span>Rs. {price.toLocaleString()}</span>
                    <small>Inclusive of taxes</small>
                </div>

                <div className="purchase-row">
                    <div className="quantity-control" aria-label="Quantity selector">
                        <button onClick={decreaseQuantity} aria-label="Decrease quantity">−</button>
                        <span aria-live="polite">{quantity}</span>
                        <button onClick={increaseQuantity} aria-label="Increase quantity">+</button>
                    </div>

                    <button className="cart-button" onClick={() => alert("Added to cart!")}>
                        Add to cart
                        <span aria-hidden="true">→</span>
                    </button>
                </div>

                <div className="total-row">
                    <span>Total</span>
                    <strong>Rs. {totalPrice.toLocaleString()}</strong>
                </div>
            </div>
        </article>
    );
}

export default ProductCounter;