import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const items = useSelector((state) => state.cart.items);

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Paradise Nursery</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/products">Plants</Link>

        <Link to="/cart" className="cart-icon">
          🛒
          <span className="cart-badge">
            {totalItems}
          </span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;