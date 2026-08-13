import React, { useMemo, useState } from "react";
import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaBars,
  FaTimes,
} from "react-icons/fa";


// COMMON PRODUCT BUILDER

// Is helper ka maqsad repeated product object structure ko
// simple banana hai. Har product mein same fields rehti hain.
const createProduct = (
  title,
  price,
  oldPrice,
  discount,
  image,
  hoverImage = image
) => ({
  title,
  price,
  oldPrice,
  discount,
  image,
  hoverImage,
});


// PRODUCT CARD

// Ye reusable component hai.
// Har category ke saare products isi component se render hote hain.
//
// Hover par:
// 1. Main image smoothly hoverImage mein change hoti hai.
// 2. Black Add to Cart bar image ke bottom par show hoti hai.
// 3. Desktop par cart bar hover par visible hoti hai.
//
// Mobile par CSS ke through cart bar visible reh sakti hai.
function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      {/* Product image area */}
      <div className="product-image-wrapper">
        {/* Discount badge */}
        <span className="discount-label">
          -{product.discount}%
        </span>

        {/* Product image */}
        <img
          src={product.image}
          alt={product.title}
          className="product-image product-image-main"
          loading="lazy"
        />

        {/* Hover image */}
        <img
          src={product.hoverImage}
          alt={`${product.title} alternate view`}
          className="product-image product-image-hover"
          loading="lazy"
        />

        {/* Add to cart overlay */}
        <button
          className="quick-cart"
          onClick={() => onAddToCart(product)}
          aria-label={`Add ${product.title} to cart`}
        >
          <FaShoppingCart />
          <span>Add to Cart</span>
        </button>
      </div>

      {/* Product information */}
      <div className="product-info">
        <h3>{product.title}</h3>

        <div className="product-price">
          <span className="current-price">
            {product.price}
          </span>

          <span className="old-price">
            {product.oldPrice}
          </span>
        </div>
      </div>
    </article>
  );
}


// PRODUCT DATA

// Same image URLs ko repeatedly type karne ki jagah reusable
// createProduct() function use kiya gaya hai.
//
// hoverImage alag image hai, jis ki wajah se hover par product
// visual smoothly change hota hai.


// STORAGE & ORGANIZATION

const storageProducts = [
  createProduct(
    "Drawer Organizer Storage Box",
    "Rs. 1,499",
    "Rs. 2,999",
    50,
    "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Large Capacity Clothes Organizer",
    "Rs. 1,899",
    "Rs. 3,499",
    45,
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Waterproof Storage Bag",
    "Rs. 1,299",
    "Rs. 2,499",
    48,
    "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Heavy Duty Storage Container",
    "Rs. 1,799",
    "Rs. 3,299",
    46,
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Transparent Plastic Storage Box",
    "Rs. 1,199",
    "Rs. 2,399",
    50,
    "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Multi Layer Shoe Organizer",
    "Rs. 1,699",
    "Rs. 3,199",
    47,
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Drawer Divider Organizer",
    "Rs. 899",
    "Rs. 1,799",
    50,
    "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Travel Packing Cubes Set",
    "Rs. 1,499",
    "Rs. 2,999",
    50,
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85"
  ),
];

// ------------------------------------------------------
// KITCHEN GADGETS
// ------------------------------------------------------
const kitchenProducts = [
  createProduct(
    "Electric Milk Frother",
    "Rs. 2,499",
    "Rs. 4,999",
    50,
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Stainless Steel Manual Juicer",
    "Rs. 1,499",
    "Rs. 2,799",
    46,
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Multi Functional Vegetable Chopper",
    "Rs. 1,799",
    "Rs. 3,499",
    49,
    "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Professional Kitchen Knife Set",
    "Rs. 2,999",
    "Rs. 5,999",
    50,
    "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Mini Garlic Electric Chopper",
    "Rs. 999",
    "Rs. 1,999",
    50,
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Herb Scissors Multi Blade",
    "Rs. 799",
    "Rs. 1,599",
    50,
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Adjustable Measuring Spoon",
    "Rs. 699",
    "Rs. 1,399",
    50,
    "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Oil Sprayer For Cooking",
    "Rs. 899",
    "Rs. 1,799",
    50,
    "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85"
  ),
];


// COOKWARE

const cookwareProducts = [
  createProduct(
    "Non Stick Mini Milk Pan",
    "Rs. 1,999",
    "Rs. 3,999",
    50,
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Pink Ceramic Coating Saucepan",
    "Rs. 2,499",
    "Rs. 4,999",
    50,
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Cast Iron Cooking Skillet",
    "Rs. 2,799",
    "Rs. 5,499",
    49,
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Double Sided Flip Griddle",
    "Rs. 3,299",
    "Rs. 6,499",
    49,
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Premium Non Stick Frying Pan",
    "Rs. 2,199",
    "Rs. 4,399",
    50,
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Ceramic Kitchen Pan",
    "Rs. 2,399",
    "Rs. 4,799",
    50,
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Kitchen Cooking Pot",
    "Rs. 2,699",
    "Rs. 5,299",
    49,
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Premium Cookware Set",
    "Rs. 4,999",
    "Rs. 9,999",
    50,
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1584949117621-a7d14d34f0c4?auto=format&fit=crop&w=800&q=85"
  ),
];


// HOUSEHOLD

const householdProducts = [
  createProduct(
    "Foldable Picnic Basket",
    "Rs. 1,999",
    "Rs. 3,999",
    50,
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Colorful Outdoor Storage Basket",
    "Rs. 1,799",
    "Rs. 3,499",
    49,
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Collapsible Picnic Basket",
    "Rs. 2,199",
    "Rs. 4,399",
    50,
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Portable Family Picnic Basket",
    "Rs. 2,399",
    "Rs. 4,799",
    50,
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Outdoor Storage Basket",
    "Rs. 1,999",
    "Rs. 3,999",
    50,
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Large Picnic Storage Bag",
    "Rs. 2,499",
    "Rs. 4,999",
    50,
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Camping Organizer Basket",
    "Rs. 2,099",
    "Rs. 4,199",
    50,
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Premium Outdoor Basket",
    "Rs. 2,599",
    "Rs. 5,199",
    50,
    "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=85"
  ),
];


// SPICE PRODUCTS

const spiceProducts = [
  createProduct(
    "Rotating Spice Tower Rack",
    "Rs. 1,899",
    "Rs. 3,799",
    50,
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Glass Spice Jars Set",
    "Rs. 1,499",
    "Rs. 2,999",
    50,
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Stainless Steel Seasoning Box",
    "Rs. 1,299",
    "Rs. 2,599",
    50,
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Wall Mounted Spice Rack",
    "Rs. 1,799",
    "Rs. 3,599",
    50,
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Kitchen Spice Organizer",
    "Rs. 1,399",
    "Rs. 2,799",
    50,
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Bamboo Spice Storage Set",
    "Rs. 1,699",
    "Rs. 3,399",
    50,
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Seasoning Container Set",
    "Rs. 1,199",
    "Rs. 2,399",
    50,
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Kitchen Counter Spice Holder",
    "Rs. 1,599",
    "Rs. 3,199",
    50,
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1590794056226-79ef3a8157e1?auto=format&fit=crop&w=800&q=85"
  ),
];


// WATER BOTTLES

const bottleProducts = [
  createProduct(
    "Stainless Steel Vacuum Flask",
    "Rs. 1,499",
    "Rs. 2,999",
    50,
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Portable Sports Water Bottle",
    "Rs. 999",
    "Rs. 1,999",
    50,
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Eco Friendly Glass Bottle",
    "Rs. 1,199",
    "Rs. 2,399",
    50,
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Cute Printed Thermal Flask",
    "Rs. 1,399",
    "Rs. 2,799",
    50,
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Insulated Travel Bottle",
    "Rs. 1,299",
    "Rs. 2,599",
    50,
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Premium Steel Water Bottle",
    "Rs. 1,599",
    "Rs. 3,199",
    50,
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Kids Printed Water Bottle",
    "Rs. 899",
    "Rs. 1,799",
    50,
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85"
  ),

  createProduct(
    "Large Capacity Thermal Bottle",
    "Rs. 1,899",
    "Rs. 3,799",
    50,
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85"
  ),
];


// PRODUCT SECTION

// Ye component different product categories ko render karta hai.
//
// Props:
// title       = category heading
// products    = category ke products
// searchTerm  = search input ki value
// onAddToCart = cart update function
function ProductSection({
  title,
  products,
  searchTerm,
  onAddToCart,
}) {
  // Search ko memoize kiya gaya hai taake unnecessary filtering
  // har render par repeat na ho.
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      product.title.toLowerCase().includes(query)
    );
  }, [products, searchTerm]);

  return (
    <section className="product-section">
      <div className="section-heading">
        <h2>{title}</h2>
        <span>SHOP NOW</span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={`${product.title}-${index}`}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="no-products">
          No products found.
        </div>
      )}
    </section>
  );
}


// APP

export default function App() {
  // Total cart item count.
  const [cartCount, setCartCount] = useState(0);

  // Search input ki current value.
  const [searchTerm, setSearchTerm] = useState("");

  // Mobile menu open/close state.
  const [mobileMenu, setMobileMenu] = useState(false);

  // Mobile search open/close state.
  const [showSearch, setShowSearch] = useState(false);

  // Product cart mein add karne par count increase karta hai.
  const addToCart = () => {
    setCartCount((previous) => previous + 1);
  };

  return (
    <div className="website">
   
          {/* HEADER */}
     
      <header className="main-header">
        <div className="top-header">

          {/* Logo */}
          <div className="logo-area">
            <div className="logo-circle">
              🛒
            </div>

            <div className="logo-text">
              <strong>SHOP</strong>
              <span>ONLINE STORE</span>
            </div>
          </div>

          {/* Desktop search */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

            <button type="button" aria-label="Search">
              <FaSearch />
            </button>
          </div>

          {/* Header actions */}
          <div className="header-actions">
            <button
              type="button"
              className="mobile-search-button"
              onClick={() => setShowSearch((value) => !value)}
              aria-label="Open search"
            >
              <FaSearch />
            </button>

            <button
              type="button"
              className="account-button"
              aria-label="My Account"
            >
              <FaUser />
              <span>My Account</span>
            </button>

            <button
              type="button"
              className="cart-button"
              aria-label={`Cart with ${cartCount} items`}
            >
              <FaShoppingCart />

              <span className="cart-count">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              className="mobile-menu-button"
              onClick={() => setMobileMenu((value) => !value)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {showSearch && (
          <div className="mobile-search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />

            <button type="button" aria-label="Search">
              <FaSearch />
            </button>
          </div>
        )}

        {/* Main navigation */}
        <nav
          className={`navigation ${
            mobileMenu ? "mobile-open" : ""
          }`}
        >
          <a href="#home">HOME</a>

          <a href="#storage">
            STORAGE & ORGANIZATION
          </a>

          <a href="#kitchen">
            KITCHEN GADGETS
          </a>

          <a href="#cookware">
            COOKWARE
          </a>

          <a href="#household">
            PICNIC & OUTDOORS
          </a>

          <a href="#bottles">
            WATER BOTTLES
          </a>
        </nav>
      </header>

      {/* HERO SECTION*/}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-left">
            <div className="exclusive">
              EXCLUSIVE
            </div>

            <h1>SALE</h1>

            <p>LIMITED TIME OFFER</p>

            <div className="hero-discount">
              UP TO <strong>50%</strong> OFF
            </div>
          </div>

          <div className="hero-middle">
            <div className="sale-circle">
              <span>UPTO</span>
              <strong>50%</strong>
              <small>OFF</small>
            </div>
          </div>

          <div className="hero-model">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85"
              alt="Shopping model"
            />
          </div>
        </div>
      </section>

      {/*  DISCOUNT BOXES*/}
      <section className="discount-section">
        <div className="discount-box blue">
          <strong>50%</strong>
          <span>OFF</span>
        </div>

        <div className="discount-box green">
          <strong>40%</strong>
          <span>OFF</span>
        </div>

        <div className="discount-box red">
          <strong>30%</strong>
          <span>OFF</span>
        </div>

        <div className="discount-box orange">
          <strong>20%</strong>
          <span>OFF</span>
        </div>
      </section>

      {/*  PRODUCTS */}
      <main>
        <div id="storage">
          <ProductSection
            title="DRAWER AND CUPBOARD ORGANIZERS"
            products={storageProducts}
            searchTerm={searchTerm}
            onAddToCart={addToCart}
          />
        </div>

        <div id="kitchen">
          <ProductSection
            title="CHOPPER AND BLENDER JUICER"
            products={kitchenProducts}
            searchTerm={searchTerm}
            onAddToCart={addToCart}
          />
        </div>

        <div id="cookware">
          <ProductSection
            title="COOKWARE ITEMS"
            products={cookwareProducts}
            searchTerm={searchTerm}
            onAddToCart={addToCart}
          />
        </div>

        {/* SOCIAL MEDIA*/}
        <section className="social-section">
          <h2>FOLLOW US</h2>

          <div className="social-icons">
            <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" className="facebook" aria-label="Facebook">
              <FaFacebookF />
              <span>Facebook</span>
            </a>

            <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" className="instagram" aria-label="Instagram">
              <FaInstagram />
              <span>Instagram</span>
            </a>

            <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" className="tiktok" aria-label="TikTok">
              <FaTiktok />
              <span>Tiktok</span>
            </a>

            <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" className="youtube" aria-label="YouTube">
              <FaYoutube />
              <span>Youtube</span>
            </a>
          </div>
        </section>

        <div id="household">
          <ProductSection
            title="HOUSE HOLD ITEMS"
            products={householdProducts}
            searchTerm={searchTerm}
            onAddToCart={addToCart}
          />
        </div>

        <ProductSection
          title="KITCHEN ITEMS"
          products={spiceProducts}
          searchTerm={searchTerm}
          onAddToCart={addToCart}
        />

        <div id="bottles">
          <ProductSection
            title="WATER BOTTLES AND DISPENSERS"
            products={bottleProducts}
            searchTerm={searchTerm}
            onAddToCart={addToCart}
          />
        </div>
      </main>

      {/*  FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h3>CUSTOMER SERVICE</h3>

            <a href="#">Help Center</a>
            <a href="#">Track Your Order</a>
            <a href="#">Returns & Refunds</a>
            <a href="#">Shipping Information</a>
            <a href="#">Payment Methods</a>
            <a href="#">Contact Us</a>
          </div>

          <div className="footer-column">
            <h3>CATEGORIES</h3>

            <a href="#">Storage</a>
            <a href="#">Kitchen Gadgets</a>
            <a href="#">Cookware</a>
            <a href="#">Household Items</a>
            <a href="#">Water Bottles</a>
          </div>

          <div className="footer-column">
            <h3>SUPPORT</h3>

            <a href="#">FAQ</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Refund Policy</a>
          </div>

          <div className="footer-column">
            <h3>QUICK LINKS</h3>

            <a href="#">About Us</a>
            <a href="#">Contact Us</a>
            <a href="#">Offers</a>
            <a href="#">New Arrivals</a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter">
          <div>
            <h3>JOIN OUR NEWSLETTER</h3>

            <p>
              Subscribe and get special offers directly
              in your inbox.
            </p>
          </div>

          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
            />

            <button type="button">
              SUBSCRIBE
            </button>
          </div>
        </div>

        {/* Footer social */}
        <div className="footer-social">
          <span>FOLLOW US</span>

          <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" aria-label="Facebook">
            <FaFacebookF />
          </a>

          <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" aria-label="Instagram">
            <FaInstagram />
          </a>

          <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" aria-label="TikTok">
            <FaTiktok />
          </a>

          <a href="https://youtu.be/Nf1SS4ff9QY?si=kR3-xpt4P_GciAFN" aria-label="YouTube">
            <FaYoutube />
          </a>
        </div>

        {/* Copyright */}
        <div className="copyright">
          © 2026 Shopping Store. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}





















