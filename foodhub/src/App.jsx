import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import PrivateRoute from "./components/PrivateRoute";

import Signup from "./signup";
import Login from "./login";
import Home from "./home";
import ConceptPage from "./concept";
import Contact from "./contact";
import Reviewspage from "./review";
import CartPage from "./cart";
import RestaurantPage from "./restaurant";
import RestaurantMenuPage from "./RestaurantMenuPage";
import CheckoutPage from "./checkout";
import ConfirmationPage from "./orderconfirmation";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route path="/concept" element={<ConceptPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/review" element={<Reviewspage />} />
            <Route
              path="/restaurant"
              element={
                <PrivateRoute>
                  <RestaurantPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/restaurants/:slug"
              element={
                <PrivateRoute>
                  <RestaurantMenuPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <PrivateRoute>
                  <CartPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <PrivateRoute>
                  <CheckoutPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/orderconfirmation"
              element={
                <PrivateRoute>
                  <ConfirmationPage />
                </PrivateRoute>
              }
            />
            <Route path="/OrderConfirmation" element={<Navigate to="/orderconfirmation" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
