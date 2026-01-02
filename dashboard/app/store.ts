import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '@/app/features/cart/cartSlice';
import categoryReducer from '@/app/features/categories/categorySlice';
import checkoutReducer from '@/app/features/checkout/checkoutSlice';
import uiReducer from '@/app/features/ui/uiSlice';

import { categoriesApi } from '@/app/features/categories/categoriesApi';
import { ordersApi } from '@/app/features/orders/ordersApi';
import { addonsApi } from '@/app/features/addons/addonsApi';
import { analyticsApi } from '@/app/features/analytics/analyticsApi';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    categories: categoryReducer,
    checkout: checkoutReducer,
    ui: uiReducer,

    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [addonsApi.reducerPath]: addonsApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(

      categoriesApi.middleware,
      ordersApi.middleware,
      addonsApi.middleware,
      analyticsApi.middleware
    ),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
