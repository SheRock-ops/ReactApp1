/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Signature Flower Collection
========================================= */

// Import the Flower interface for TypeScript type safety.
import type { Flower } from '../models/Flower';

// Define the flower collection using a typed array.
// Each flower has a unique ID, name, description,
// category, price and image path.

const flowerData: Flower[] = [

    // Romantic Collection — Roses.
    {
        id: 1,
        name: "Roses",
        description: "A rose is nature’s masterpiece, blooming with beauty, strength, and timeless grace.",
        category: "Romantic",
        price: 29.99,
        image: "/images/roses.jpg"
    },

    // Romantic Collection — Peonies.
    {
        id: 2,
        name: "Peonies",
        description: "A peony blooms like a royal crown, overflowing with beauty, abundance, and grace.",
        category: "Romantic",
        price: 29.99,
        image: "/images/peonies.jpg"
    },

    // Seasonal Collection — Tulips.
    {
        id: 3,
        name: "Tulips",
        description: "A tulip rises with effortless elegance, turning simplicity into timeless beauty.",
        category: "Seasonal",
        price: 19.99,
        image: "/images/tulips.jpg"
    },

    // Seasonal Collection — Sunflowers.
    {
        id: 4,
        name: "Sunflowers",
        description: "A sunflower stands tall and fearless, forever chasing the light with unwavering optimism.",
        category: "Seasonal",
        price: 29.99,
        image: "/images/sunflowers.jpg"
    },

    // Elegant Collection — Lilies.
    {
        id: 5,
        name: "Lilies",
        description: "A lily blooms with celestial elegance, embodying purity, grace, and timeless beauty.",
        category: "Elegant",
        price: 29.99,
        image: "/images/lilies.jpg"
    },

    // Elegant Collection — Hydrangeas.
    {
        id: 6,
        name: "Hydrangeas",
        description: "A hydrangea blooms with abundant beauty, symbolizing heartfelt emotions and lasting bonds.",
        category: "Elegant",
        price: 29.99,
        image: "/images/hydrangeas.jpg"
    },

    // Elegant Collection — Orchids.
    {
        id: 7,
        name: "Orchids",
        description: "An orchid blooms with exotic beauty, representing luxury, strength, and refinement.",
        category: "Elegant",
        price: 39.99,
        image: "/images/orchids.jpg"
    },

    // Seasonal Collection — Cherry Blossoms.
    {
        id: 8,
        name: "Cherry Blossoms",
        description: "A cherry blossom blooms with delicate beauty, symbolizing the fleeting nature of life and the arrival of spring.",
        category: "Seasonal",
        price: 29.99,
        image: "/images/cherryblossoms.jpg"
    }

];

// Export the collection for use in other React components.
export default flowerData;