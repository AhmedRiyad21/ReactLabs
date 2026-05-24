import { createSlice } from '@reduxjs/toolkit';

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    hasLoaded: false
  },
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      state.hasLoaded = true;
    },
    reduceStockById: (state, action) => {
      const product = state.items.find(p => p.id === action.payload);
      if (product && product.stock > 0) {
        product.stock -= 1;
      }
    },
    increaseStockById: (state, action) => {
      const product = state.items.find(p => p.id === action.payload);
      if (product) {
        product.stock += 1;
      }
    }
  }
});

export const { setProducts, reduceStockById, increaseStockById } = productsSlice.actions;
export default productsSlice.reducer;