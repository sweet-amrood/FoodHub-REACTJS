import { useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import SiteFooter from "./components/SiteFooter";
import { useCart } from "./context/CartContext";
import { getRestaurantBySlug } from "./data/restaurants";
import { getMenuSections, getTotalMenuItemCount } from "./utils/menuHelpers";
import { parsePrice, formatPrice } from "./utils/price";
import "./restaurant.css";

const DELIVERY_FEE = 100;

export default function RestaurantMenuPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { cartItems, addToCart } = useCart();
  const restaurant = getRestaurantBySlug(slug);
  const [quantity, setQuantity] = useState({});
  const [message, setMessage] = useState("");

  const restaurantCartItems = useMemo(
    () => cartItems.filter((item) => item.restaurantName === restaurant?.name),
    [cartItems, restaurant?.name]
  );

  const currentSelection = useMemo(() => {
    if (!restaurant) return [];
    return restaurant.menu
      .filter((item) => quantity[item.name] > 0)
      .map((item) => ({
        ...item,
        quantity: quantity[item.name],
        lineTotal: quantity[item.name] * parsePrice(item.price),
      }));
  }, [restaurant, quantity]);

  const selectionSubtotal = currentSelection.reduce((sum, i) => sum + i.lineTotal, 0);
  const cartSubtotal = restaurantCartItems.reduce(
    (sum, item) => sum + item.quantity * parsePrice(item.price),
    0
  );
  const selectionItemCount = currentSelection.reduce((sum, i) => sum + i.quantity, 0);
  const cartItemCount = restaurantCartItems.reduce((sum, i) => sum + i.quantity, 0);
  const grandTotal = selectionSubtotal + cartSubtotal + (cartItemCount > 0 || selectionItemCount > 0 ? DELIVERY_FEE : 0);

  if (!restaurant) {
    return (
      <div>
        <Navbar />
        <main className="restaurants-page menu-not-found">
          <h1>Restaurant not found</h1>
          <Link to="/restaurant" className="menu-btn-secondary">Back to restaurants</Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const handleIncrease = (item) => {
    setQuantity((prev) => ({
      ...prev,
      [item.name]: (prev[item.name] || 0) + 1,
    }));
    setMessage("");
  };

  const handleDecrease = (item) => {
    setQuantity((prev) => ({
      ...prev,
      [item.name]: Math.max((prev[item.name] || 0) - 1, 0),
    }));
  };

  const handleAddToCart = () => {
    if (currentSelection.length === 0) {
      setMessage("Please select at least one item.");
      return;
    }
    currentSelection.forEach((item) => {
      addToCart(item, item.quantity, restaurant.name);
    });
    setMessage(`${currentSelection.length} item type(s) added to cart!`);
    setQuantity({});
  };

  const menuSections = getMenuSections(restaurant);
  const totalItems = getTotalMenuItemCount(restaurant);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(`menu-section-${sectionId}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderMenuCard = (item) => {
    const qty = quantity[item.name] || 0;
    const isSelected = qty > 0;
    return (
      <article
        key={item.name}
        className={`menu-card ${isSelected ? "menu-card-selected" : ""}`}
      >
        <div className="menu-card-info">
          <h3>{item.name}</h3>
          <p className="menu-card-price">{item.price}</p>
        </div>
        <div className="menu-card-actions">
          <div className="quantity-controls menu-qty-controls">
            <button
              type="button"
              className="quantity-button"
              onClick={() => handleDecrease(item)}
              aria-label="Decrease"
            >
              −
            </button>
            <span className="quantity-display">{qty}</span>
            <button
              type="button"
              className="quantity-button"
              onClick={() => handleIncrease(item)}
              aria-label="Increase"
            >
              +
            </button>
          </div>
          {isSelected && (
            <span className="menu-line-total">
              {formatPrice(qty * parsePrice(item.price))}
            </span>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="menu-page-wrapper">
      <Navbar />

      <div
        className="menu-hero-banner"
        style={{ backgroundImage: `url(${restaurant.image})` }}
      >
        <div className="menu-hero-overlay">
          <button type="button" className="back-link-btn menu-back-btn" onClick={() => navigate("/restaurant")}>
            <i className="fas fa-arrow-left"></i> All Restaurants
          </button>
          <div className="menu-hero-text">
            <h1>{restaurant.name}</h1>
            <p>{restaurant.description}</p>
            <div className="menu-hero-meta">
              <span className="menu-rating-badge">{restaurant.rating}</span>
              <span><i className="fas fa-map-marker-alt"></i> {restaurant.location}</span>
            </div>
          </div>
        </div>
      </div>

      <main className="menu-layout">
        <section className="menu-items-section">
          <div className="menu-section-title">
            <h2>Menu</h2>
            <span className="menu-item-count">{totalItems} items · {menuSections.length} categories</span>
          </div>

          <nav className="menu-category-nav" aria-label="Menu categories">
            {menuSections.map((section) => (
              <button
                key={section.id}
                type="button"
                className="menu-category-pill"
                onClick={() => scrollToSection(section.id)}
              >
                <i className={`fas ${section.icon}`}></i>
                <span>{section.title}</span>
                <span className="pill-count">{section.items.length}</span>
              </button>
            ))}
          </nav>

          <div className="menu-sections-list">
            {menuSections.map((section) => (
              <div
                key={section.id}
                id={`menu-section-${section.id}`}
                className="menu-category-block"
              >
                <div className="menu-category-header">
                  <div className="menu-category-icon">
                    <i className={`fas ${section.icon}`}></i>
                  </div>
                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.items.length} items available</p>
                  </div>
                </div>
                <div className="menu-grid">{section.items.map(renderMenuCard)}</div>
              </div>
            ))}
          </div>

          {message && (
            <p className={`menu-feedback ${message.includes("added") ? "success" : "warn"}`}>
              {message}
            </p>
          )}
        </section>

        <aside className="order-summary-sidebar">
          <div className="order-summary-card sticky-summary">
            <h3><i className="bi bi-receipt"></i> Order Summary</h3>

            {currentSelection.length > 0 && (
              <div className="summary-block">
                <h4>Current selection</h4>
                <ul className="summary-list">
                  {currentSelection.map((item) => (
                    <li key={item.name}>
                      <span className="summary-item-name">
                        {item.name} × {item.quantity}
                      </span>
                      <span>{formatPrice(item.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
                <div className="summary-row">
                  <span>Selection subtotal</span>
                  <strong>{formatPrice(selectionSubtotal)}</strong>
                </div>
              </div>
            )}

            {restaurantCartItems.length > 0 && (
              <div className="summary-block">
                <h4>In your cart</h4>
                <ul className="summary-list">
                  {restaurantCartItems.map((item, idx) => (
                    <li key={`${item.name}-${idx}`}>
                      <span className="summary-item-name">
                        {item.name} × {item.quantity}
                      </span>
                      <span>
                        {formatPrice(item.quantity * parsePrice(item.price))}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="summary-row">
                  <span>Cart subtotal</span>
                  <strong>{formatPrice(cartSubtotal)}</strong>
                </div>
              </div>
            )}

            {currentSelection.length === 0 && restaurantCartItems.length === 0 && (
              <p className="summary-empty">Select items from the menu to see your order details here.</p>
            )}

            {(selectionItemCount > 0 || cartItemCount > 0) && (
              <div className="summary-totals">
                <div className="summary-row">
                  <span>Items ({selectionItemCount + cartItemCount})</span>
                  <span>{formatPrice(selectionSubtotal + cartSubtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery fee</span>
                  <span>{formatPrice(DELIVERY_FEE)}</span>
                </div>
                <div className="summary-row summary-grand-total">
                  <span>Estimated total</span>
                  <strong>{formatPrice(grandTotal)}</strong>
                </div>
              </div>
            )}

            <div className="summary-actions">
              <button
                type="button"
                className="menu-btn-primary"
                onClick={handleAddToCart}
                disabled={currentSelection.length === 0}
              >
                <i className="bi bi-cart-plus"></i> Add to Cart
              </button>
              <button
                type="button"
                className="menu-btn-secondary"
                onClick={() => navigate("/cart")}
              >
                View Full Cart ({cartItems.reduce((s, i) => s + i.quantity, 0)})
              </button>
            </div>
          </div>
        </aside>
      </main>

      <SiteFooter />
    </div>
  );
}
