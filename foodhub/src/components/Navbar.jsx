import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex justify-between items-center px-6 h-20 bg-white shadow-md">
      <div className="homeNavbar">
        <div className="logo-container">
          <Link to="/home" className="logo font-bold text-xl text-red-500 flex items-center gap-2">
            <i className="fas fa-utensils"></i> FoodHub
          </Link>
        </div>

        <nav className="hidden md:flex space-x-6 mr-6">
          <Link to="/concept" className="font-semibold hover:text-red-500">
            <b>About Us</b>
          </Link>
          <Link to="/restaurant" className="font-semibold hover:text-red-500">
            <b>Restaurants</b>
          </Link>
          <Link to="/review" className="font-semibold hover:text-red-500">
            <b>Reviews</b>
          </Link>
          <Link to="/contact" className="font-semibold hover:text-red-500">
            <b>Contact Us</b>
          </Link>
          {isAuthenticated ? (
            <>
              <span className="font-semibold text-gray-600">
                Hi, {user?.name || user?.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="font-semibold hover:text-red-500 bg-transparent border-none cursor-pointer"
              >
                <b>Logout</b>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="font-semibold hover:text-red-500">
                <b>Login</b>
              </Link>
              <Link to="/signup" className="font-semibold hover:text-red-500">
                <b>Sign Up</b>
              </Link>
            </>
          )}
        </nav>

        <Link to="/cart" style={{ marginRight: "20px" }} className="text-xl cart-icon hover:text-red-500">
          <i className="bi bi-cart-fill"></i>
          {cartCount > 0 && (
            <span className="cart-badge" style={{ marginLeft: 4, fontSize: "0.85rem" }}>
              ({cartCount})
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
