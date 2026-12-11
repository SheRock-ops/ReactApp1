/* =========================================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Main Application Component
========================================================= */

// Import React hooks.
import { useState } from "react";

// Import application styles.
import "./App.css";

// Import application components.
import Header from "./components/Header";
import Footer from "./components/Footer";
import FlowerList from "./components/FlowerList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import CartSummary from "./components/CartSummary";

// Import flower collection data.
import flowerData from "./data/flowerData";

// Import custom shopping cart hook.
import useCart from "./hooks/useCart";


function App() {

    /* =====================================================
       APPLICATION STATE
    ===================================================== */

    // Store the current search query.
    const [searchTerm, setSearchTerm] = useState("");

    // Store the selected flower category.
    const [selectedCategory, setSelectedCategory] =
        useState("All");

    // Retrieve shopping cart state and operations.
    const {
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        tax,
        total
    } = useCart();


    /* =====================================================
       SEARCH AND CATEGORY FILTERING
    ===================================================== */

    // Normalize the search query.
    const query = searchTerm.toLowerCase().trim();

    // Filter flowers by search query and selected category.
    const filteredFlowers = flowerData.filter(flower => {

        const matchesSearch =
            flower.name.toLowerCase().includes(query) ||
            flower.category.toLowerCase().includes(query) ||
            flower.description.toLowerCase().includes(query);

        const matchesCategory =
            selectedCategory === "All" ||
            flower.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    // Reset all collection filters.
    function resetFilters(): void {

        setSearchTerm("");
        setSelectedCategory("All");

    }


    /* =====================================================
       APPLICATION LAYOUT
    ===================================================== */

    return (

        <div className="app" id="home">

            {/* Application header. */}
            <Header totalItems={totalItems} />

            <main>

                {/* =========================================
                    HERO SECTION
                ========================================= */}

                <section
                    className="hero"
                    aria-label="Welcome to Fleuréverse"
                >

                    <div className="hero-copy">

                        <span className="eyebrow">
                            ✦ Exquisite by Nature ✦
                        </span>

                        <h2>
                            Where Every Bloom Becomes a
                            Masterpiece.
                        </h2>

                        <p className="hero-description">
                            Welcome to Fleuréverse, where
                            nature's timeless beauty meets
                            the elegance of thoughtful
                            floral artistry.
                        </p>

                        <p className="hero-subtitle">
                            From romantic roses to extraordinary
                            orchids, discover blooms that
                            celebrate love, life and every
                            beautiful moment in between.
                        </p>

                        {/* Hero navigation buttons. */}
                        <div className="hero-actions">

                            <a
                                href="#collection"
                                className="primary-button"
                            >
                                Explore the Collection
                                <span> →</span>
                            </a>

                            <a
                                href="#shopping-bag"
                                className="secondary-button"
                            >
                                View Shopping Bag ({totalItems})
                            </a>

                        </div>

                        {/* Signature brand statement. */}
                        <div className="hero-signature">

                            <span aria-hidden="true">
                                ❀
                            </span>

                            <p>
                                Curated with passion.
                                Inspired by nature.
                            </p>

                        </div>

                    </div>

                    {/* Signature floral photography. */}
                    <div className="hero-image">

                        <img
                            src="/images/hero-floral.jpeg"
                            alt="Fleuréverse signature luxury floral arrangement"
                            fetchPriority="high"
                        />

                        <div className="hero-overlay">

                            <span>
                                The Fleuréverse Experience
                            </span>

                            <h3>
                                Elegance in Every Petal
                            </h3>

                        </div>

                    </div>

                </section>


                {/* =========================================
                    SEARCH SECTION
                ========================================= */}

                <section
                    className="search-section"
                    aria-label="Search flowers"
                >

                    <SearchBar
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                    />

                </section>


                {/* =========================================
                    CATEGORY FILTER SECTION
                ========================================= */}

                <section
                    className="category-section"
                    aria-label="Flower categories"
                >

                    <CategoryFilter
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                    />

                </section>


                {/* =========================================
                    SIGNATURE FLOWER COLLECTION
                ========================================= */}

                <section
                    id="collection"
                    className="collection-section"
                >

                    {/* Collection introduction. */}
                    <div className="collection-header">

                        <span className="eyebrow">
                            ✦ Nature's Finest Creations ✦
                        </span>

                        <h2>
                            The Signature Collection
                        </h2>

                        <p>
                            Discover a thoughtfully curated
                            collection of extraordinary blooms,
                            each telling its own beautiful story.
                        </p>

                        <span
                            className="collection-decoration"
                            aria-hidden="true"
                        >
                            ❀
                        </span>

                    </div>


                    {/* Collection results and reset button. */}
                    <div className="collection-toolbar">

                        <p
                            className="results-count"
                            aria-live="polite"
                        >
                            Showing {filteredFlowers.length} of{" "}
                            {flowerData.length} blooms
                        </p>

                        {(searchTerm !== "" ||
                            selectedCategory !== "All") && (

                            <button
                                type="button"
                                className="reset-filters-button"
                                onClick={resetFilters}
                            >
                                Reset Filters
                            </button>

                        )}

                    </div>


                    {/* Display the filtered flower collection. */}
                    <FlowerList
                        flowers={filteredFlowers}
                        cart={cart}
                        onAdd={addToCart}
                        onRemove={removeFromCart}
                    />


                    {/* =====================================
                        SINGLE CENTERED COLLECTION QUOTE
                    ===================================== */}

                    <div className="collection-quote">

                        <span
                            className="quote-decoration"
                            aria-hidden="true"
                        >
                            ✦
                        </span>

                        <p>
                            Every bloom has a story.
                            Let yours begin with Fleuréverse.
                        </p>

                        <span
                            className="quote-decoration"
                            aria-hidden="true"
                        >
                            ✦
                        </span>

                    </div>

                </section>


                {/* =========================================
                    SHOPPING BAG SECTION
                ========================================= */}

                <section
                    id="shopping-bag"
                    className="shopping-bag-section"
                    aria-label="Your shopping bag"
                >

                    <CartSummary
                        cart={cart}
                        totalItems={totalItems}
                        subtotal={subtotal}
                        tax={tax}
                        total={total}
                        onAdd={addToCart}
                        onRemove={removeFromCart}
                        onClear={clearCart}
                    />

                </section>

            </main>

            {/* Application footer. */}
            <Footer />

        </div>

    );

}

export default App;