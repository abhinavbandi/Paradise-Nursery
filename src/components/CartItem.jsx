import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  return (
    <div>
      <h2>Shopping Cart</h2>

      {/* ✅ Empty cart */}
      {cart.items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.items.map(item => (
            <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
              
              {/* ✅ Image */}
              <img src={item.image} alt={item.name} width="100" />

              {/* ✅ Name + price */}
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>

              {/* ✅ Quantity controls */}
              <div>
                <button onClick={() => dispatch(updateQuantity({ id: item.id, type: 'decrement' }))}>
                  -
                </button>

                <span style={{ margin: "0 10px" }}>{item.quantity}</span>

                <button onClick={() => dispatch(updateQuantity({ id: item.id, type: 'increment' }))}>
                  +
                </button>
              </div>

              {/* ✅ Total per item */}
              <p>Total: ${item.price * item.quantity}</p>

              {/* ✅ Delete button */}
              <button onClick={() => dispatch(removeItem(item.id))}>
                Delete
              </button>

            </div>
          ))}

          {/* ✅ Total cart amount */}
          <h3>Total Cart Amount: ${cart.totalAmount}</h3>

          {/* ✅ Buttons */}
          <button onClick={() => alert("Coming Soon")}>
            Checkout
          </button>

          <button onClick={() => window.location.reload()}>
            Continue Shopping
          </button>
        </>
      )}
    </div>
  );
}

export default CartItem;
