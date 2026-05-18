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

        {
          id: 7,
          name: "Jade Plant",
          cost: 14.99,

          image:
            "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
        },

        {
          id: 8,
          name: "Snake Plant",
          cost: 18.99,

          image:
            "https://images.unsplash.com/photo-1593482896848-7c8746fd9f0f",
        },

        {
          id: 9,
          name: "Zebra Plant",
          cost: 11.99,

          image:
            "https://images.unsplash.com/photo-1485955900006-10f4d324d411",
        },

        {
          id: 10,
          name: "Ponytail Palm",
          cost: 22.99,

          image:
            "https://images.unsplash.com/photo-1509423355108-74d6976757f1",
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

        {
          id: 11,
          name: "Fiddle Leaf Fig",
          cost: 45.99,

          image:
            "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
        },

        {
          id: 12,
          name: "Philodendron",
          cost: 19.99,

          image:
            "https://images.unsplash.com/photo-1597055181300-e30ba154c5c6",
        },

        {
          id: 13,
          name: "Rubber Plant",
          cost: 28.99,

          image:
            "https://images.unsplash.com/photo-1509423355108-74d6976757f1",
        },

        {
          id: 14,
          name: "Pothos",
          cost: 12.99,

          image:
            "https://images.unsplash.com/photo-1593482896848-7c8746fd9f0f",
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

        {
          id: 15,
          name: "English Ivy",
          cost: 13.99,

          image:
            "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
        },

        {
          id: 16,
          name: "Boston Fern",
          cost: 16.99,

          image:
            "https://images.unsplash.com/photo-1597055181300-e30ba154c5c6",
        },

        {
          id: 17,
          name: "Dracaena",
          cost: 21.99,

          image:
            "https://images.unsplash.com/photo-1509423355108-74d6976757f1",
        },

        {
          id: 18,
          name: "Bamboo Palm",
          cost: 29.99,

          image:
            "https://images.unsplash.com/photo-1593482896848-7c8746fd9f0f",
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