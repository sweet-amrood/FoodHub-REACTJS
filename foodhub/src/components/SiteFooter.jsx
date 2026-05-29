import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/restaurant">Restaurants</Link></li>
            <li><Link to="/review">Reviews</Link></li>
            <li><Link to="/concept">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Our Restaurants</h3>
          <ul>
            <li><Link to="/restaurant">Pakistani Cuisine</Link></li>
            <li><Link to="/restaurant">Fast Food</Link></li>
            <li><Link to="/restaurant">BBQ &amp; Grill</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p><i className="fas fa-map-marker-alt"></i> Model Town, Lahore, Pakistan</p>
          <p><i className="fas fa-phone"></i> +92 300 1234567</p>
          <p><i className="fas fa-envelope"></i> info@foodhub.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2023 FoodHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
