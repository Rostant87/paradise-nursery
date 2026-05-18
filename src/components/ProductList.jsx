import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../CartSlice";
import Navbar from "./Navbar";

const ProductList = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const plantCategories = [
    {
      category: "Succulents & Cacti",

      plants: [
        {
          id: 1,
          name: "Aloe Vera",
          cost: 12.99,

          image:
            "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
        },

        {
          id: 2,
          name: "Echeveria",
          cost: 9.99,

          image:
            "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735",
        },
      ],
    },

    {
      category: "Tropical Plants",

      plants: [
        {
          id: 3,
          name: "Monstera Deliciosa",
          cost: 24.99,

          image:
            "https://images.unsplash.com/photo-1545239351-1141bd82e8a6",
        },

        {
          id: 4,
          name: "Bird of Paradise",
          cost: 34.99,

          image:
            "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb",
        },
      ],
    },

    {
      category: "Air Purifying Plants",

      plants: [
        {
          id: 5,
          name: "Peace Lily",
          cost: 15.99,

          image:
            "https://images.unsplash.com/photo-1483794344563-d27a8d18014e",
        },

        {
          id: 6,
          name: "Spider Plant",
          cost: 10.99,

          image:
            "https://images.unsplash.com/photo-1512428813834-c702c7702b78",
        },
      ],
    },
  ];

  return (
    <>
      <Navbar />

      <div className="products-page">
        {plantCategories.map((category) => (
          <div key={category.category}>
            <h2 className="category-title">
              {category.category}
            </h2>

            <div className="products-grid">
              {category.plants.map((plant) => {
                const isAdded = cartItems.some(
                  (item) => item.id === plant.id
                );

                return (
                  <div
                    className="product-card"
                    key={plant.id}
                  >
                    <img
                      src={plant.image}
                      alt={plant.name}
                    />

                    <h3>{plant.name}</h3>

                    <p>
                      ${plant.cost.toFixed(2)}
                    </p>

                    <button
                      disabled={isAdded}
                      className={
                        isAdded ? "disabled-btn" : ""
                      }
                      onClick={() =>
                        dispatch(addItem(plant))
                      }
                    >
                      {isAdded
                        ? "Added"
                        : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductList;