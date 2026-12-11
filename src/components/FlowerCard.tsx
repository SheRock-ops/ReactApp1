/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Flower Product Card Component
========================================= */

// Import the Flower interface for TypeScript type safety.
import type { Flower } from "../models/Flower";

// Define the properties received from the parent component.
interface FlowerCardProps {
    flower: Flower;
    quantity: number;
    onAdd: (flower: Flower) => void;
    onRemove: (id: number) => void;
}


/* =========================================
   FLOWER CARD COMPONENT
========================================= */

function FlowerCard({
    flower,
    quantity,
    onAdd,
    onRemove
}: FlowerCardProps) {

    // Calculate the subtotal for the selected flower.
    const subtotal = flower.price * quantity;

    // Determine whether the flower is in the shopping bag.
    const isInBag = quantity > 0;

    return (

        <article className="flower-card">

            {/* =====================================
                PRODUCT IMAGE
            ===================================== */}

            <div className="flower-image-wrapper">

                <img
                    src={flower.image}
                    alt={flower.name}
                    className="flower-image"
                    loading="lazy"
                />

                {/* Display a badge for selected flowers. */}
                {isInBag && (

                    <span className="in-bag-badge">
                        ✓ In Your Bag
                    </span>

                )}

            </div>


            {/* =====================================
                PRODUCT INFORMATION
            ===================================== */}

            <div className="flower-content">

                {/* Display the flower category. */}
                <span className="category">
                    {flower.category}
                </span>

                {/* Display the flower name. */}
                <h2 className="flower-name">
                    {flower.name}
                </h2>

                {/* Display the flower description. */}
                <p className="flower-description">
                    {flower.description}
                </p>


                {/* =================================
                    PRODUCT PURCHASE SECTION
                ================================= */}

                <div className="flower-purchase">

                    {/* Format the price to two decimal places. */}
                    <h3 className="price">
                        ${flower.price.toFixed(2)}
                    </h3>


                    {/* =============================
                        QUANTITY CONTROLS
                    ============================= */}

                    <div className="quantity-controls">

                        {/* Remove one flower from the bag. */}
                        <button
                            type="button"
                            className="remove-button"
                            onClick={() => onRemove(flower.id)}
                            disabled={quantity === 0}
                            aria-label={`Remove one ${flower.name}`}
                        >
                            −
                        </button>


                        {/* Display the current quantity. */}
                        <div
                            className="quantity-display"
                            aria-live="polite"
                        >

                            <span className="quantity-number">
                                {quantity}
                            </span>

                            <small className="quantity-label">
                                In your bag
                            </small>

                        </div>


                        {/* Add one flower to the bag. */}
                        <button
                            type="button"
                            className="increase-button"
                            onClick={() => onAdd(flower)}
                            aria-label={`Add one ${flower.name}`}
                        >
                            +
                        </button>

                    </div>


                    {/* =============================
                        PRODUCT SUBTOTAL
                    ============================= */}

                    {/* Keep the subtotal visible at zero
                        to maintain consistent card alignment. */}

                    <div className="flower-subtotal">

                        <span className="subtotal-label">
                            Item subtotal
                        </span>

                        <strong className="subtotal-value">
                            ${subtotal.toFixed(2)}
                        </strong>

                    </div>

                </div>

            </div>

        </article>

    );

}

// Export the component for use in FlowerList.tsx.
export default FlowerCard;