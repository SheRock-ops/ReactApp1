/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Custom Shopping Cart Hook

   Responsibilities:
   - Manage shopping cart state
   - Add and remove flowers
   - Clear the shopping cart
   - Calculate quantities and prices
   - Calculate Ontario HST
   - Persist cart data using LocalStorage
========================================= */

// Import React hooks for state management and side effects.
import { useState, useEffect } from "react";

// Import interfaces for TypeScript type safety.
import type { Flower } from "../models/Flower";
import type { CartItem } from "../models/CartItem";

/* =========================================
   SHOPPING CART CONSTANTS
========================================= */

// LocalStorage key used to save the shopping cart.
const CART_STORAGE_KEY = "flowerCart";

// Ontario Harmonized Sales Tax rate.
const HST_RATE = 0.13;

/* =========================================
   CUSTOM SHOPPING CART HOOK
========================================= */

function useCart() {

    /* =====================================
       INITIALIZE SHOPPING CART
    ===================================== */

    // Restore previously saved cart data from LocalStorage.
    const [cart, setCart] = useState<CartItem[]>(() => {

        try {

            const savedCart = localStorage.getItem(
                CART_STORAGE_KEY
            );

            // Return an empty cart when no saved data exists.
            if (!savedCart) {
                return [];
            }

            // Convert the saved JSON string into an array.
            const parsed = JSON.parse(savedCart);

            // Ensure the saved cart is an array.
            if (!Array.isArray(parsed)) {
                return [];
            }

            // Remove invalid cart entries before restoring them.
            return parsed.filter(
                (item): item is CartItem =>

                    item !== null &&
                    typeof item === "object" &&
                    item.flower !== null &&
                    typeof item.flower === "object" &&

                    typeof item.flower.id === "number" &&
                    typeof item.flower.name === "string" &&
                    typeof item.flower.image === "string" &&
                    typeof item.flower.description === "string" &&
                    typeof item.flower.category === "string" &&

                    typeof item.flower.price === "number" &&
                    Number.isFinite(item.flower.price) &&
                    item.flower.price >= 0 &&

                    Number.isSafeInteger(item.quantity) &&
                    item.quantity > 0
            );

        } catch (error) {

            // Recover safely if saved cart data is corrupted.
            console.warn(
                "Unable to restore the shopping cart.",
                error
            );

            return [];

        }

    });

    /* =====================================
       PERSIST SHOPPING CART
    ===================================== */

    // Save the shopping cart whenever its state changes.
    useEffect(() => {

        try {

            localStorage.setItem(
                CART_STORAGE_KEY,
                JSON.stringify(cart)
            );

        } catch (error) {

            // Keep the application working if storage is unavailable.
            console.warn(
                "Unable to save the shopping cart.",
                error
            );

        }

    }, [cart]);

    /* =====================================
       ADD FLOWER TO CART
    ===================================== */

    function addToCart(flower: Flower): void {

        // Use the previous cart state to ensure accurate updates.
        setCart((previousCart) => {

            // Check whether the flower already exists in the cart.
            const existingItem = previousCart.find(
                (item) => item.flower.id === flower.id
            );

            // Increase the quantity of an existing flower.
            if (existingItem) {

                return previousCart.map((item) =>

                    item.flower.id === flower.id

                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }

                        : item

                );

            }

            // Add a new flower with an initial quantity of one.
            return [

                ...previousCart,

                {
                    flower,
                    quantity: 1
                }

            ];

        });

    }

    /* =====================================
       REMOVE FLOWER FROM CART
    ===================================== */

    function removeFromCart(id: number): void {

        setCart((previousCart) =>

            previousCart

                // Decrease the quantity of the selected flower.
                .map((item) =>

                    item.flower.id === id

                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }

                        : item

                )

                // Remove flowers whose quantity reaches zero.
                .filter((item) => item.quantity > 0)

        );

    }

    /* =====================================
       CLEAR SHOPPING CART
    ===================================== */

    function clearCart(): void {

        // Reset the shopping cart to an empty array.
        setCart([]);

    }

    /* =====================================
       CALCULATE TOTAL QUANTITY
    ===================================== */

    // Calculate the combined quantity of all flowers.
    const totalItems = cart.reduce(

        (total, item) => total + item.quantity,

        0

    );

    /* =====================================
       CALCULATE SHOPPING CART SUBTOTAL
    ===================================== */

    // Calculate monetary values in cents to reduce
    // floating-point rounding errors.
    const subtotalInCents = cart.reduce(

        (total, item) =>

            total +
            Math.round(item.flower.price * 100) *
            item.quantity,

        0

    );

    // Convert the subtotal back into dollars.
    const subtotal = subtotalInCents / 100;

    /* =====================================
       CALCULATE ONTARIO HST
    ===================================== */

    // Calculate and round the tax to the nearest cent.
    const taxInCents = Math.round(
        subtotalInCents * HST_RATE
    );

    // Convert the tax amount into dollars.
    const tax = taxInCents / 100;

    /* =====================================
       CALCULATE GRAND TOTAL
    ===================================== */

    // Combine the subtotal and tax.
    const total = (
        subtotalInCents + taxInCents
    ) / 100;

    /* =====================================
       RETURN SHOPPING CART FUNCTIONALITY
    ===================================== */

    // Expose cart state, actions and calculated values
    // to the components that use this custom hook.
    return {
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        tax,
        total
    };

}

// Export the reusable custom shopping cart hook.
export default useCart;