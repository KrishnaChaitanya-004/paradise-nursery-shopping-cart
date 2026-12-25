import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice.jsx';

// Redux store holding the shopping cart state.
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
