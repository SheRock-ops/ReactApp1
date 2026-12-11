/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Luxury Shopping Cart Summary Component
========================================= */

// Import interfaces for TypeScript type safety.
import type { CartItem } from "../models/CartItem";
import type { Flower } from "../models/Flower";

// Define the properties received from App.tsx.
interface CartSummaryProps {
    cart: CartItem[];
    totalItems: number;
    subtotal: number;
    tax: number;
    total: number;
    onAdd: (flower: Flower) => void;
    onRemove: (id: number) => void;
    onClear: () => void;
}

// Format monetary values using Canadian currency.
function formatCurrency(amount: number): string {

    return new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD"
    }).format(amount);

}

// Display the shopping cart and calculated order totals.
function CartSummary({
    cart,
    totalItems,
    subtotal,
    tax,
    total,
    onAdd,
    onRemove,
    onClear
}: CartSummaryProps) {

    return (

        <section
            className="cart-summary"
            id="shopping-bag"
            aria-label="Shopping bag summary"
        >

            {/* =====================================
                SHOPPING BAG INTRODUCTION
            ===================================== */}

            <div className="cart-intro">

                <div
                    className="cart-decoration"
                    aria-hidden="true"
                >
                    ❀
                </div>

                <span className="cart-eyebrow">
                    ✦ YOUR CURATED FLORAL SELECTION ✦
                </span>

                <h2>Your Shopping Bag</h2>

                <p>
                    Beautiful choices. Unforgettable moments.
                </p>

            </div>

            {/* =====================================
                EMPTY SHOPPING BAG
            ===================================== */}

            {cart.length === 0 ? (

                <div className="cart-empty-state">

                    <svg
                        width="65"
                        height="65"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        aria-hidden="true"
                    >
                        <path d="M4 7h16l1 14H3L4 7Z" />

                        <path d="M8 9V5a4 4 0 0 1 8 0v4" />
                    </svg>

                    <h3>
                        Your Bag Awaits Its First Bloom
                    </h3>

                    <p>
                        Every beautiful story begins
                        with a single flower.
                    </p>

                    <p>
                        Explore our signature collection
                        and discover something extraordinary.
                    </p>

                </div>

            ) : (

                <div className="cart-layout">

                    {/* =================================
                        SHOPPING CART PRODUCTS
                    ================================= */}

                    <div className="cart-products">

                        <h3 className="cart-section-title">
                            Your Floral Selection
                        </h3>

                        {/* Render each flower in the shopping cart. */}
                        {cart.map((item) => (

                            <article
                                className="cart-item"
                                key={item.flower.id}
                            >

                                {/* Product image. */}
                                <img
                                    src={item.flower.image}
                                    alt={item.flower.name}
                                    className="cart-item-image"
                                    loading="lazy"
                                />

                                {/* Product information. */}
                                <div className="cart-item-details">

                                    <span className="cart-item-category">
                                        {item.flower.category}
                                    </span>

                                    <h4>
                                        {item.flower.name}
                                    </h4>

                                    <p>
                                        {formatCurrency(
                                            item.flower.price
                                        )} each
                                    </p>

                                    {/* Shopping cart quantity controls. */}
                                    <div className="cart-quantity-controls">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                onRemove(item.flower.id)
                                            }
                                            aria-label={
                                                `Remove one ${item.flower.name}`
                                            }
                                        >
                                            −
                                        </button>

                                        <span aria-live="polite">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                onAdd(item.flower)
                                            }
                                            aria-label={
                                                `Add one ${item.flower.name}`
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                {/* Calculate the individual product subtotal. */}
                                <div className="cart-item-price">

                                    <span>Item subtotal</span>

                                    <strong>
                                        {formatCurrency(
                                            item.flower.price *
                                            item.quantity
                                        )}
                                    </strong>

                                </div>

                            </article>

                        ))}

                        {/* Clear all products from the shopping cart. */}
                        <button
                            type="button"
                            className="clear-cart-button"
                            onClick={onClear}
                        >
                            Clear Shopping Bag
                        </button>

                    </div>

                    {/* =================================
                        ORDER SUMMARY
                    ================================= */}

                    <aside className="cart-order-summary">

                        <span className="order-eyebrow">
                            ✦ THE FINAL DETAILS ✦
                        </span>

                        <h3>Order Summary</h3>

                        {/* Display the combined product quantity. */}
                        <div className="cart-total-row">

                            <span>Total Flowers</span>

                            <strong>{totalItems}</strong>

                        </div>

                        {/* Display the subtotal before tax. */}
                        <div className="cart-total-row">

                            <span>Subtotal</span>

                            <strong>
                                {formatCurrency(subtotal)}
                            </strong>

                        </div>

                        {/* Display Ontario HST. */}
                        <div className="cart-total-row">

                            <span>Ontario HST (13%)</span>

                            <strong>
                                {formatCurrency(tax)}
                            </strong>

                        </div>

                        {/* Display the final order total. */}
                        <div
                            className="grand-total"
                            aria-live="polite"
                        >

                            <span>Grand Total</span>

                            <strong>
                                {formatCurrency(total)}
                            </strong>

                        </div>

                        <p className="currency-note">
                            All prices are in Canadian dollars.
                        </p>

                        <div className="order-decoration">
                            ────── ❀ ──────
                        </div>

                        <p className="order-message">
                            Thoughtfully selected.
                            Beautifully inspired.
                            Made for your special moments.
                        </p>

                    </aside>

                </div>

            )}

        </section>

    );

}

// Export the component for use in App.tsx.
export default CartSummary;