import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '../../types';

interface CartState {
  items: CartItem[];
  totalCartAmount: number;
}

const initialState: CartState = {
  items: [],
  totalCartAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      state.items.push(action.payload);
      state.totalCartAmount += action.payload.totalPrice;
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const index = state.items.findIndex(item => item.cartId === action.payload);
      if (index !== -1) {
        state.totalCartAmount -= state.items[index].totalPrice;
        state.items.splice(index, 1);
      }
    },
    resetCart: (state) => {
      state.items = [];
      state.totalCartAmount = 0;
    }
  },
});

export const { addToCart, removeFromCart, resetCart } = cartSlice.actions;
export default cartSlice.reducer;