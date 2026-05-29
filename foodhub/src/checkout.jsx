import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar";
import SiteFooter from "./components/SiteFooter";
import { useCart } from "./context/CartContext";
import { parsePrice, formatPrice } from "./utils/price";
import {
  formatCardNumber,
  formatExpiry,
  formatCvv,
  getCardDigits,
  detectCardBrand,
  validateCardDetails,
} from "./utils/cardHelpers";
import "./restaurant.css";
import "./checkout.css";

const DELIVERY_FEE = 100;

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const [address, setAddress] = useState({
    houseNumber: "",
    streetNumber: "",
    area: "",
    city: "",
  });
  const [addressErrors, setAddressErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardDetails, setCardDetails] = useState({
    cardHolderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [cardErrors, setCardErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("address") || "null");
    if (saved) setAddress(saved);
  }, []);

  useEffect(() => {
    if (cartItems.length === 0 && !isSubmitting) {
      navigate("/cart", { replace: true });
    }
  }, [cartItems.length, navigate, isSubmitting]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.quantity * parsePrice(item.price),
    0
  );
  const totalWithDelivery = subtotal + DELIVERY_FEE;
  const itemCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  const validateAddress = () => {
    const errors = {};
    if (!address.houseNumber.trim()) errors.houseNumber = "Required";
    if (!address.streetNumber.trim()) errors.streetNumber = "Required";
    if (!address.area.trim()) errors.area = "Required";
    if (!address.city.trim()) errors.city = "Required";
    setAddressErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormError("Please complete your delivery address.");
      return false;
    }
    localStorage.setItem("address", JSON.stringify(address));
    return true;
  };

  const processCardPayment = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const digits = getCardDigits(cardDetails.cardNumber);
        if (digits.startsWith("0000")) {
          reject(new Error("Card declined. Please use a different card."));
        } else {
          resolve();
        }
      }, 1800);
    });
  };

  const placeOrder = async (method) => {
    if (isSubmitting || isProcessingPayment) return;
    setFormError("");
    setCardErrors({});

    if (!validateAddress()) return;

    if (!method) {
      setFormError("Please select a payment method.");
      return;
    }

    if (method === "card") {
      const { valid, errors } = validateCardDetails(cardDetails);
      if (!valid) {
        setCardErrors(errors);
        setFormError("Please fix card details below.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      if (method === "card") {
        setIsProcessingPayment(true);
        await processCardPayment();
        setIsProcessingPayment(false);
      }

      const digits = getCardDigits(cardDetails.cardNumber);
      const orderDetails = {
        orderNumber: `ORD-${Math.floor(Math.random() * 10000)}`,
        cartItems,
        totalBill: totalWithDelivery,
        address,
        paymentMethod: method,
        cardDetails:
          method === "card"
            ? {
                cardHolderName: cardDetails.cardHolderName.trim(),
                last4: digits.slice(-4),
                expiryDate: cardDetails.expiryDate,
                brand: detectCardBrand(cardDetails.cardNumber),
              }
            : undefined,
      };

      await axios.post("http://localhost:5000/placeOrder", orderDetails);
      clearCart();
      navigate("/orderconfirmation", { state: { orderDetails } });
    } catch (err) {
      setIsProcessingPayment(false);
      setFormError(
        err.message || "Error placing the order. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const cardBrand = detectCardBrand(cardDetails.cardNumber);
  const displayCardNumber =
    cardDetails.cardNumber.replace(/\s/g, "").length > 0
      ? cardDetails.cardNumber
      : "•••• •••• •••• ••••";

  const updateCard = (field, value) => {
    setCardDetails((prev) => ({ ...prev, [field]: value }));
    setCardErrors((prev) => ({ ...prev, [field]: undefined }));
    setFormError("");
  };

  return (
    <div className="checkout-page-wrapper">
      <Navbar />

      <header className="checkout-page-header">
        <div className="checkout-page-header-inner">
          <button
            type="button"
            className="back-link-btn checkout-back-btn"
            onClick={() => navigate("/cart")}
          >
            <i className="fas fa-arrow-left"></i> Back to Cart
          </button>
          <h1>Checkout</h1>
          <p>Complete your delivery details and payment</p>
        </div>
      </header>

      <div className="checkout-layout">
        <div className="checkout-main-panel">
          {isProcessingPayment && (
            <div className="checkout-processing">
              <div className="checkout-spinner"></div>
              Processing card payment securely...
            </div>
          )}

          {formError && (
            <div className="checkout-alert checkout-alert-error">{formError}</div>
          )}

          <section className="checkout-card-panel">
            <h2>
              <i className="fas fa-location-dot"></i> Delivery Address
            </h2>
            <div className="checkout-form-row">
              <div className="checkout-field">
                <label htmlFor="houseNumber">House / Flat No.</label>
                <input
                  id="houseNumber"
                  type="text"
                  placeholder="e.g. 12A"
                  value={address.houseNumber}
                  className={addressErrors.houseNumber ? "field-error-input" : ""}
                  onChange={(e) =>
                    setAddress({ ...address, houseNumber: e.target.value })
                  }
                />
                {addressErrors.houseNumber && (
                  <p className="checkout-field-error">{addressErrors.houseNumber}</p>
                )}
              </div>
              <div className="checkout-field">
                <label htmlFor="streetNumber">Street</label>
                <input
                  id="streetNumber"
                  type="text"
                  placeholder="e.g. Main Street"
                  value={address.streetNumber}
                  className={addressErrors.streetNumber ? "field-error-input" : ""}
                  onChange={(e) =>
                    setAddress({ ...address, streetNumber: e.target.value })
                  }
                />
                {addressErrors.streetNumber && (
                  <p className="checkout-field-error">{addressErrors.streetNumber}</p>
                )}
              </div>
            </div>
            <div className="checkout-form-row">
              <div className="checkout-field">
                <label htmlFor="area">Area</label>
                <input
                  id="area"
                  type="text"
                  placeholder="e.g. Gulberg"
                  value={address.area}
                  className={addressErrors.area ? "field-error-input" : ""}
                  onChange={(e) => setAddress({ ...address, area: e.target.value })}
                />
                {addressErrors.area && (
                  <p className="checkout-field-error">{addressErrors.area}</p>
                )}
              </div>
              <div className="checkout-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  type="text"
                  placeholder="e.g. Lahore"
                  value={address.city}
                  className={addressErrors.city ? "field-error-input" : ""}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                />
                {addressErrors.city && (
                  <p className="checkout-field-error">{addressErrors.city}</p>
                )}
              </div>
            </div>
          </section>

          <section className="checkout-card-panel">
            <h2>
              <i className="fas fa-wallet"></i> Payment Method
            </h2>
            <div className="payment-method-grid">
              <button
                type="button"
                className={`payment-method-card ${paymentMethod === "cash" ? "selected" : ""}`}
                onClick={() => {
                  setPaymentMethod("cash");
                  setFormError("");
                  setCardErrors({});
                }}
              >
                <i className="fas fa-money-bill-wave"></i>
                <span>Cash on Delivery</span>
                <small>Pay when your order arrives</small>
              </button>
              <button
                type="button"
                className={`payment-method-card ${paymentMethod === "card" ? "selected" : ""}`}
                onClick={() => {
                  setPaymentMethod("card");
                  setFormError("");
                }}
              >
                <i className="fas fa-credit-card"></i>
                <span>Debit / Credit Card</span>
                <small>Visa, Mastercard & more</small>
              </button>
            </div>

            {paymentMethod === "card" && (
              <div className="card-payment-section">
                <div className="card-preview">
                  <div className="card-preview-top">
                    <div className="card-chip"></div>
                    <i
                      className={`fab ${
                        cardBrand === "visa"
                          ? "fa-cc-visa"
                          : cardBrand === "mastercard"
                            ? "fa-cc-mastercard"
                            : cardBrand === "amex"
                              ? "fa-cc-amex"
                              : "fa-credit-card"
                      } card-brand-icon`}
                    ></i>
                  </div>
                  <div className="card-number-display">{displayCardNumber}</div>
                  <div className="card-preview-bottom">
                    <div>
                      <div className="card-holder-label">Cardholder</div>
                      <div className="card-holder-name">
                        {cardDetails.cardHolderName || "YOUR NAME"}
                      </div>
                    </div>
                    <div>
                      <div className="card-expiry-label">Expires</div>
                      <div className="card-expiry-value">
                        {cardDetails.expiryDate || "MM/YY"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-form-grid">
                  <div className="checkout-field card-form-full">
                    <label htmlFor="cardHolderName">Name on card</label>
                    <input
                      id="cardHolderName"
                      type="text"
                      placeholder="As printed on card"
                      value={cardDetails.cardHolderName}
                      className={cardErrors.cardHolderName ? "field-error-input" : ""}
                      onChange={(e) => updateCard("cardHolderName", e.target.value)}
                    />
                    {cardErrors.cardHolderName && (
                      <p className="checkout-field-error">{cardErrors.cardHolderName}</p>
                    )}
                  </div>
                  <div className="checkout-field card-form-full">
                    <label htmlFor="cardNumber">Card number</label>
                    <input
                      id="cardNumber"
                      type="text"
                      inputMode="numeric"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={cardDetails.cardNumber}
                      className={cardErrors.cardNumber ? "field-error-input" : ""}
                      onChange={(e) =>
                        updateCard("cardNumber", formatCardNumber(e.target.value))
                      }
                    />
                    {cardErrors.cardNumber && (
                      <p className="checkout-field-error">{cardErrors.cardNumber}</p>
                    )}
                  </div>
                  <div className="checkout-field">
                    <label htmlFor="expiryDate">Expiry date</label>
                    <input
                      id="expiryDate"
                      type="text"
                      inputMode="numeric"
                      placeholder="MM/YY"
                      maxLength={5}
                      value={cardDetails.expiryDate}
                      className={cardErrors.expiryDate ? "field-error-input" : ""}
                      onChange={(e) =>
                        updateCard("expiryDate", formatExpiry(e.target.value))
                      }
                    />
                    {cardErrors.expiryDate && (
                      <p className="checkout-field-error">{cardErrors.expiryDate}</p>
                    )}
                  </div>
                  <div className="checkout-field">
                    <label htmlFor="cvv">CVV</label>
                    <input
                      id="cvv"
                      type="password"
                      inputMode="numeric"
                      placeholder="•••"
                      maxLength={4}
                      value={cardDetails.cvv}
                      className={cardErrors.cvv ? "field-error-input" : ""}
                      onChange={(e) => updateCard("cvv", formatCvv(e.target.value))}
                    />
                    {cardErrors.cvv && (
                      <p className="checkout-field-error">{cardErrors.cvv}</p>
                    )}
                  </div>
                </div>

                <p className="card-secure-note">
                  <i className="fas fa-lock"></i>
                  Your card details are validated locally for this demo. Only the last 4 digits are saved with your order.
                </p>
              </div>
            )}
          </section>
        </div>

        <aside className="checkout-order-sidebar">
          <div className="order-summary-card">
            <h3>
              <i className="bi bi-receipt"></i> Order Summary
            </h3>

            <ul className="checkout-items-list">
              {cartItems.map((item, idx) => (
                <li key={`${item.name}-${idx}`}>
                  <div className="checkout-item-meta">
                    <strong>{item.name}</strong>
                    <span>
                      {item.restaurantName} · Qty {item.quantity}
                    </span>
                  </div>
                  <span>{formatPrice(item.quantity * parsePrice(item.price))}</span>
                </li>
              ))}
            </ul>

            <div className="checkout-totals-block">
              <div className="checkout-total-row">
                <span>Items ({itemCount})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="checkout-total-row">
                <span>Delivery fee</span>
                <span>{formatPrice(DELIVERY_FEE)}</span>
              </div>
              <div className="checkout-total-row grand">
                <span>Total</span>
                <span>{formatPrice(totalWithDelivery)}</span>
              </div>
            </div>

            {paymentMethod === "cash" && (
              <div className="checkout-alert checkout-alert-info">
                <i className="fas fa-info-circle"></i> Keep exact change ready if possible.
              </div>
            )}

            <div className="checkout-actions">
              {paymentMethod === "card" ? (
                <button
                  type="button"
                  className="checkout-place-btn checkout-place-btn-card"
                  disabled={isSubmitting || isProcessingPayment}
                  onClick={() => placeOrder("card")}
                >
                  <i className="fas fa-lock"></i>
                  {isProcessingPayment
                    ? "Processing..."
                    : `Pay ${formatPrice(totalWithDelivery)}`}
                </button>
              ) : paymentMethod === "cash" ? (
                <button
                  type="button"
                  className="checkout-place-btn checkout-place-btn-cash"
                  disabled={isSubmitting}
                  onClick={() => placeOrder("cash")}
                >
                  <i className="fas fa-check-circle"></i>
                  {isSubmitting ? "Placing Order..." : "Place Order (Cash)"}
                </button>
              ) : (
                <button
                  type="button"
                  className="checkout-place-btn checkout-place-btn-cash"
                  disabled
                >
                  Select a payment method
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>

      <SiteFooter />
    </div>
  );
}
