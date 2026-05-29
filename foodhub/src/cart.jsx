import { useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import SiteFooter from "./components/SiteFooter";
import { useCart } from "./context/CartContext";
import { parsePrice } from "./utils/price";
import background1Img from "./assets/background.jpg";
import "./restaurant.css";

const DELIVERY_FEE = 100;

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * parsePrice(item.price),
    0
  );

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) return;
    navigate("/checkout");
  };

  return (
    <div
      className="main"
      style={{
        backgroundImage: `url(${background1Img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
      }}
    >
      <Navbar />
      <div className="cart-container">
        <h3>Your Cart</h3>

        <div className="checkout-table">
          <div className="checkout-header">
            <div className="header-item">Item</div>
            <div className="header-item">Restaurant</div>
            <div className="header-item">Qty</div>
            <div className="header-item">Unit</div>
            <div className="header-item">Total</div>
          </div>

          {cartItems.length === 0 ? (
            <p className="empty-cart-msg">Your cart is empty</p>
          ) : (
            cartItems.map((item, index) => (
              <div className="checkout-item" key={`${item.name}-${item.restaurantName}-${index}`}>
                <div className="item-name">{item.name}</div>
                <div className="item-restaurant">{item.restaurantName}</div>
                <div className="item-quantity">{item.quantity}</div>
                <div className="item-price">{item.price}</div>
                <div className="item-total">
                  {item.quantity * parsePrice(item.price)}
                </div>
              </div>
            ))
          )}

          <div className="checkout-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>Rs. {DELIVERY_FEE}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>Rs. {subtotal + DELIVERY_FEE}</span>
            </div>
          </div>

          <div className="checkout-buttons">
            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="checkout-btn"
              disabled={cartItems.length === 0}
            >
              Proceed to Checkout
            </button>
          </div>

          <div className="additional-buttons">
            <button type="button" onClick={clearCart} className="clear-btn">
              Clear Cart
            </button>
            <button type="button" onClick={() => navigate("/restaurant")} className="add-items-btn">
              Add More Items
            </button>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default CartPage;
