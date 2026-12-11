/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Flower Category Filter Component
========================================= */

// Define the properties received from the parent component.
interface CategoryFilterProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
}

// Define the available flower categories and decorative icons.
const categories = [
    {
        value: "All",
        label: "All Blooms",
        icon: "❀"
    },
    {
        value: "Romantic",
        label: "Romantic",
        icon: "♡"
    },
    {
        value: "Seasonal",
        label: "Seasonal",
        icon: "☀"
    },
    {
        value: "Elegant",
        label: "Elegant",
        icon: "✧"
    }
];

// Display category buttons for filtering the flower collection.
function CategoryFilter({
    selectedCategory,
    onCategoryChange
}: CategoryFilterProps) {

    return (

        <section
            className="category-section"
            aria-label="Flower category filters"
        >

            {/* =====================================
                CATEGORY INTRODUCTION
            ===================================== */}

            <div className="category-intro">

                <span className="category-eyebrow">
                    ✦ EXPLORE OUR FLORAL COLLECTIONS ✦
                </span>

                <h2>A Bloom for Every Occasion</h2>

                <p>
                    Find the perfect expression of every emotion.
                </p>

            </div>

            {/* =====================================
                CATEGORY FILTER BUTTONS
            ===================================== */}

            <div className="category-filter">

                {/* Render a button for each available category. */}
                {categories.map((category) => (

                    <button
                        key={category.value}
                        type="button"

                        // Highlight the currently selected category.
                        className={
                            selectedCategory === category.value
                                ? "category-button active"
                                : "category-button"
                        }

                        // Notify the parent when a category is selected.
                        onClick={() =>
                            onCategoryChange(category.value)
                        }

                        // Communicate the selected state to screen readers.
                        aria-pressed={
                            selectedCategory === category.value
                        }
                    >

                        {/* Decorative category icon. */}
                        <span
                            className="category-icon"
                            aria-hidden="true"
                        >
                            {category.icon}
                        </span>

                        {/* Display the category name. */}
                        <span>{category.label}</span>

                    </button>

                ))}

            </div>

            {/* Display the currently selected collection. */}
            <p
                className="category-selection"
                aria-live="polite"
            >
                Exploring:{" "}

                <strong>
                    {selectedCategory === "All"
                        ? "All Collections"
                        : `${selectedCategory} Collection`}
                </strong>

            </p>

        </section>

    );

}

// Export the component for use in App.tsx.
export default CategoryFilter;