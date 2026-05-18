import { useSelector, useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from "../CartSlice";

import { useNavigate } from "react-router-dom";

import Navbar from "./Navbar";

const CartItem = () => {
  const items = useSelector(
    (state) => state.cart.items
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const calculateTotalPlants = () => {
    return items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const calculateTotalCost = () => {
    return items.reduce(
      (total, item) =>
        total + item.cost * item.quantity,
      0
    );
  };

  const totalPlants = calculateTotalPlants();
  const totalCost = calculateTotalCost();

  return (
    <>
      <Navbar />

      <div className="cart-page">
        {items.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>

            <button
              onClick={() =>
                navigate("/products")
              }
            >
              Go Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-summary">
              <h2>
                Total Plants: {totalPlants}
              </h2>

              <h2>
                Total Cost: $
                {totalCost.toFixed(2)}
              </h2>
            </div>

            {items.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>
                    Unit Price: $
                    {item.cost.toFixed(2)}
                  </p>

                  <p>
                    Total: $
                    {(
                      item.cost * item.quantity
                    ).toFixed(2)}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        dispatch(
                          decreaseQuantity(
                            item.id
                          )
                        )
                      }
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        dispatch(
                          increaseQuantity(
                            item.id
                          )
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => {
                      if (window.confirm("Are you sure you want to remove this item from your cart?")) {
                        dispatch(removeItem(item.id));
                      }
                    }}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-actions">
              <button
                onClick={() =>
                  navigate("/products")
                }
              >
                Continue Shopping
              </button>

              <button
                onClick={() =>
                  alert("Coming Soon!")
                }
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartItem;