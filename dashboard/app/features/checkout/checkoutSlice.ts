import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { CartItem } from '../../types';

interface CustomerInfo {
  name: string;
  email: string;
  phone?: string;
  company?: string;
}

interface CheckoutState {
  isProcessing: boolean;
  orderId: string | null;
  error: string | null;
  success: boolean;
}

const initialState: CheckoutState = {
  isProcessing: false,
  orderId: null,
  error: null,
  success: false,
};

export const processCheckout = createAsyncThunk(
  'checkout/processCheckout',
  async (checkoutData: { items: CartItem[]; totalAmount: number; customerInfo: CustomerInfo }) => {
    const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/orders`, {
      items: checkoutData.items,
      totalAmount: checkoutData.totalAmount,
      customerInfo: checkoutData.customerInfo,
    });
    return response.data;
  }
);

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    resetCheckout: (state) => {
      state.isProcessing = false;
      state.orderId = null;
      state.error = null;
      state.success = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(processCheckout.pending, (state) => {
        state.isProcessing = true;
        state.error = null;
        state.success = false;
      })
      .addCase(processCheckout.fulfilled, (state, action: PayloadAction<{ orderId: string }>) => {
        state.isProcessing = false;
        state.orderId = action.payload.orderId;
        state.success = true;
      })
      .addCase(processCheckout.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.error.message || 'Checkout failed';
        state.success = false;
      });
  },
});

export const { resetCheckout, clearError } = checkoutSlice.actions;
export default checkoutSlice.reducer;
