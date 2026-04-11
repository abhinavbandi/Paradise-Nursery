import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalAmount: 0,
  },
  reducers: {

    // ✅ Add item to cart
    addItem(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }

      state.totalAmount += newItem.price;
    },

    // ✅ Remove item completely
    removeItem(state, action) {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        state.totalAmount -= existingItem.price * existingItem.quantity;
        state.items = state.items.filter(item => item.id !== id);
      }
    },

    // ✅ Update quantity (increase/decrease)
    updateQuantity(state, action) {
      const { id, type } = action.payload;
      const existingItem = state.items.find(item => item.id === id);

      if (!existingItem) return;

      if (type === 'increment') {
        existingItem.quantity += 1;
        state.totalAmount += existingItem.price;
      } else if (type === 'decrement') {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
          state.totalAmount -= existingItem.price;
        }
      }
    }

  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
