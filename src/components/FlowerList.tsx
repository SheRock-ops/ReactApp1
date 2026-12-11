/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Signature Flower Collection Component

   Displays flower cards and connects each
   flower to the shopping cart functionality.
========================================= */

// Import the reusable flower card component.
import FlowerCard from "./FlowerCard";

// Import interfaces for TypeScript type safety.
import type { Flower } from "../models/Flower";
import type { CartItem } from "../models/CartItem";


/* =========================================
   COMPONENT PROPERTIES
========================================= */

// Define the properties received from App.tsx.
interface FlowerListProps {
    flowers: Flower[];
    cart: CartItem[];
    onAdd: (flower: Flower) => void;
    onRemove: (id: number) => void;
}


/* =========================================
   FLOWER LIST COMPONENT
========================================= */

function FlowerList({
    flowers,
    cart,
    onAdd,
    onRemove
}: FlowerListProps) {

    /* =====================================
       EMPTY COLLECTION STATE
    ===================================== */

    // Display a message when no flowers match
    // the current search or category filter.
    if (flowers.length === 0) {

        return (

            <div className="collection-empty-state">

                <div
                    className="empty-flower-icon"
                    aria-hidden="true"
                >
                    ❀
                </div>

                <span className="collection-eyebrow">
                    A LITTLE PAUSE IN BLOOM
                </span>

                <h2>No Flowers Found</h2>

                <p>
                    We couldn't find any blooms matching
                    your selection.
                </p>

                <p>
                    Try another search or explore a
                    different floral collection.
                </p>

            </div>

        );

    }


    /* =====================================
       FLOWER COLLECTION GRID
    ===================================== */

    return (

        <div className="flower-list">

            {/* Render each flower using its unique ID. */}
            {flowers.map((flower) => {

                // Find the corresponding flower in the cart.
                const cartItem = cart.find(
                    (item) => item.flower.id === flower.id
                );

                // Default to zero when the flower
                // is not currently in the cart.
                const quantity = cartItem?.quantity ?? 0;

                // Pass flower information and shopping
                // cart operations to the reusable card.
                return (

                    <FlowerCard
                        key={flower.id}
                        flower={flower}
                        quantity={quantity}
                        onAdd={onAdd}
                        onRemove={onRemove}
                    />

                );

            })}

        </div>

    );

}

// Export the component for use in App.tsx.
export default FlowerList;