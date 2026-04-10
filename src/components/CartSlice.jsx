import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalAmount: 0 },
  reducers: {
    addToCart(state, action) {
      const item = action.payload;
      const existing = state.items.find(i => i.id === item.id);
      if (existing) existing.quantity++;
      else state.items.push({ ...item, quantity: 1 });
      state.totalAmount += item.price;
    }
  }
});

export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
