import { createSlice } from '@reduxjs/toolkit';

import { createOrder } from './actions';

import type { PayloadAction } from '@reduxjs/toolkit';

type TOrderState = {
  number: number | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: TOrderState = {
  number: null,
  isLoading: false,
  error: null,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrder: () => initialState,
    setOrderError: (state, action: PayloadAction<string>) => {
      state.number = null;
      state.isLoading = false;
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.number = null;
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.isLoading = false;
        state.number = action.payload.order.number;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Не удалось оформить заказ';
      });
  },
  selectors: {
    selectOrderNumber: (state) => state.number,
    selectOrderLoading: (state) => state.isLoading,
    selectOrderError: (state) => state.error,
  },
});

export const { clearOrder, setOrderError } = orderSlice.actions;

export const { selectOrderNumber, selectOrderLoading, selectOrderError } =
  orderSlice.selectors;
