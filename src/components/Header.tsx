/* =========================================
   FLEURÉVERSE — THE ART OF BLOOMING
   Luxury Header Component
========================================= */

// Define the properties received from the parent component.
interface HeaderProps {
    totalItems: number;
}

// Display the brand identity and current shopping cart count.
function Header({ totalItems }: HeaderProps) {

    return (

        <header className="header">

            {/* Luxury brand introduction. */}
            <div className="brand-eyebrow">
                ✦ THE LUXURY FLORAL ATELIER ✦
            </div>

            {/* Custom floral logo using SVG. */}
            <div className="brand-logo">

                <svg
                    viewBox="0 0 100 100"
                    width="90"
                    height="90"
                    aria-hidden="true"
                >

                    {/* Render eight decorative flower petals. */}
                    {Array.from({ length: 8 }, (_, index) => (

                        <ellipse
                            key={index}
                            cx="50"
                            cy="29"
                            rx="11"
                            ry="22"
                            transform={`rotate(${index * 45} 50 50)`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                        />

                    ))}

                    {/* Centre of the floral logo. */}
                    <circle
                        cx="50"
                        cy="50"
                        r="7"
                        fill="currentColor"
                    />

                </svg>

            </div>

            {/* Main website branding. */}
            <h1>Fleuréverse</h1>

            {/* Brand tagline. */}
            <p className="brand-tagline">
                The Art of Blooming
            </p>

            {/* Decorative gold divider. */}
            <div
                className="brand-divider"
                aria-hidden="true"
            >
                <span></span>
                <span className="brand-diamond">◆</span>
                <span></span>
            </div>

            {/* Short introduction to the floral boutique. */}
            <p className="brand-description">
                Luxury blooms. Timeless elegance.
                Unforgettable moments.
            </p>

            {/* Display the total quantity of flowers in the cart. */}
            <div className="cart-count" aria-live="polite">

                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                >
                    <path d="M4 7h16l1 14H3L4 7Z" />
                    <path d="M8 9V5a4 4 0 0 1 8 0v4" />
                </svg>

                <span>
                    Shopping Bag
                </span>

                <span className="cart-badge">
                    {totalItems}
                </span>

            </div>

        </header>

    );

}

// Export the Header component for use in App.tsx.
export default Header;