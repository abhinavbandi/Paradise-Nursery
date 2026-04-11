import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // ✅ Categories with 6 plants each
  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/100" },
        { id: 2, name: "Snake Plant", price: 15, image: "https://via.placeholder.com/100" },
        { id: 3, name: "Peace Lily", price: 20, image: "https://via.placeholder.com/100" },
        { id: 4, name: "Spider Plant", price: 12, image: "https://via.placeholder.com/100" },
        { id: 5, name: "Areca Palm", price: 18, image: "https://via.placeholder.com/100" },
        { id: 6, name: "Rubber Plant", price: 22, image: "https://via.placeholder.com/100" }
      ]
    },
    {
      category: "Succulents",
      plants: [
        { id: 7, name: "Echeveria", price: 8, image: "https://via.placeholder.com/100" },
        { id: 8, name: "Haworthia", price: 9, image: "https://via.placeholder.com/100" },
        { id: 9, name: "Jade Plant", price: 14, image: "https://via.placeholder.com/100" },
        { id: 10, name: "Sedum", price: 7, image: "https://via.placeholder.com/100" },
        { id: 11, name: "Kalanchoe", price: 11, image: "https://via.placeholder.com/100" },
        { id: 12, name: "Agave", price: 16, image: "https://via.placeholder.com/100" }
      ]
    },
    {
      category: "Flowering Plants",
      plants: [
        { id: 13, name: "Rose", price: 25, image: "https://via.placeholder.com/100" },
        { id: 14, name: "Orchid", price: 30, image: "https://via.placeholder.com/100" },
        { id: 15, name: "Jasmine", price: 20, image: "https://via.placeholder.com/100" },
        { id: 16, name: "Hibiscus", price: 18, image: "https://via.placeholder.com/100" },
        { id: 17, name: "Marigold", price: 10, image: "https://via.placeholder.com/100" },
        { id: 18, name: "Tulip", price: 22, image: "https://via.placeholder.com/100" }
      ]
    }
  ];

  // ✅ Check if item already in cart
  const isInCart = (id) => {
    return cartItems.some(item => item.id === id);
  };

  // ✅ Handle add to cart
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <h1>Our Plants</h1>

      {plantsArray.map((category, index) => (
        <div key={index}>
          <h2>{category.category}</h2>

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {category.plants.map((plant) => (
              <div key={plant.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
                
                {/* ✅ Thumbnail */}
                <img src={plant.image} alt={plant.name} width="100" />

                <h3>{plant.name}</h3>
                <p>${plant.price}</p>

                {/* ✅ Add to Cart with disable */}
                <button
                  onClick={() => handleAddToCart(plant)}
                  disabled={isInCart(plant.id)}
                >
                  {isInCart(plant.id) ? "Added" : "Add to Cart"}
                </button>

              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
