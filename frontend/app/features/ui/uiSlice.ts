import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isCartOpen: boolean;
  isCheckoutModalOpen: boolean;
  loading: boolean;
  notification: {
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
    visible: boolean;
  };
}

const initialState: UiState = {
  isCartOpen: false,
  isCheckoutModalOpen: false,
  loading: false,
  notification: {
    message: '',
    type: 'info',
    visible: false,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
    openCart: (state) => {
      state.isCartOpen = true;
    },
    closeCart: (state) => {
      state.isCartOpen = false;
    },
    toggleCheckoutModal: (state) => {
      state.isCheckoutModalOpen = !state.isCheckoutModalOpen;
    },
    openCheckoutModal: (state) => {
      state.isCheckoutModalOpen = true;
    },
    closeCheckoutModal: (state) => {
      state.isCheckoutModalOpen = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    showNotification: (state, action: PayloadAction<{ message: string; type: 'success' | 'error' | 'info' | 'warning' }>) => {
      state.notification = {
        ...action.payload,
        visible: true,
      };
    },
    hideNotification: (state) => {
      state.notification.visible = false;
    },
  },
});

export const {
  toggleCart,
  openCart,
  closeCart,
  toggleCheckoutModal,
  openCheckoutModal,
  closeCheckoutModal,
  setLoading,
  showNotification,
  hideNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
