import backgroundImage from "../assets/background.jpg";
import "../auth.css";

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div
      className="auth-page"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="auth-card">
        <div className="auth-card-header">
          <div className="auth-brand">
            <i className="fas fa-utensils"></i> FoodHub
          </div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="auth-card-body">
          {children}
          {footer && <div className="auth-footer">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
