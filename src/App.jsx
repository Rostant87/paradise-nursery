import { Routes, Route, useNavigate } from "react-router-dom";

import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

const App = () => {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="landing-page">
            <div className="overlay">
              <h1>Paradise Nursery</h1>

              <AboutUs />

              <button
                className="start-btn"
                onClick={() =>
                  navigate("/products")
                }
              >
                Get Started
              </button>
            </div>
          </div>
        }
      />

      <Route
        path="/products"
        element={<ProductList />}
      />

      <Route
        path="/cart"
        element={<CartItem />}
      />
    </Routes>
  );
};

export default App;