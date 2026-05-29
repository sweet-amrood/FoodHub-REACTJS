import { Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import SiteFooter from "./components/SiteFooter";
import { restaurantData } from "./data/restaurants";
import "./restaurant.css";

const RestaurantPage = () => {
  return (
    <div>
      <Navbar />
      <main className="restaurants-page">
        <h1>Our Featured Restaurants</h1>
        <p className="restaurants-subtitle">Select a restaurant to view its menu on a separate page</p>
        <div className="restaurant-grid">
          {restaurantData.map((restaurant) => (
            <Link
              key={restaurant.slug}
              to={`/restaurants/${restaurant.slug}`}
              className="restaurant-card restaurant-card-link"
            >
              <img src={restaurant.image} alt={restaurant.name} />
              <h2>{restaurant.name}</h2>
              <p>{restaurant.description}</p>
              <div className="rating">{restaurant.rating}</div>
              <p>
                <i className="fas fa-map-marker-alt"></i> {restaurant.location}
              </p>
              <span className="view-menu-label">View Menu →</span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default RestaurantPage;
