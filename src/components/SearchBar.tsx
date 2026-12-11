/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Live Flower Search Component
========================================= */

// Define the properties received from the parent component.
interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

// Display a controlled search input for the flower collection.
function SearchBar({
    searchTerm,
    onSearchChange
}: SearchBarProps) {

    return (

        <section
            className="search-section"
            aria-label="Search flower collection"
        >

            {/* Luxury search introduction. */}
            <div className="search-intro">

                <span className="search-eyebrow">
                    ✦ FIND YOUR PERFECT BLOOM ✦
                </span>

                <h2>
                    What makes your heart bloom?
                </h2>

                <p>
                    Discover the perfect flowers for every
                    beautiful moment.
                </p>

            </div>

            {/* =====================================
                SEARCH INPUT
            ===================================== */}

            <div className="search-bar">

                {/* Decorative search icon. */}
                <svg
                    className="search-icon"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />

                    <path d="m16 16 5 5" />
                </svg>

                {/* Update the search term whenever the user types. */}
                <input
                    type="text"
                    id="flower-search"
                    value={searchTerm}
                    onChange={(event) =>
                        onSearchChange(event.target.value)
                    }
                    placeholder="Search roses, tulips, orchids..."
                    aria-label="Search flowers"
                    autoComplete="off"
                />

                {/* Display the clear button only when text exists. */}
                {searchTerm.length > 0 && (

                    <button
                        type="button"
                        className="clear-search-button"
                        onClick={() => onSearchChange("")}
                        aria-label="Clear flower search"
                    >
                        ×
                    </button>

                )}

            </div>

            {/* Display a helpful search suggestion. */}
            <p className="search-hint">
                Discover by flower name, category or description.
            </p>

        </section>

    );

}

// Export the component for use in App.tsx.
export default SearchBar;