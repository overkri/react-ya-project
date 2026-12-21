import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import { getApiErrorMessage } from '@utils/api-error';
import { ORDERS_URL } from '@utils/url-constants';

export type TCreateOrderResponse = {
  success: boolean;
  name: string;
  order: {
    number: number;
  };
};

export const createOrder = createAsyncThunk<
  TCreateOrderResponse,
  string[],
  { rejectValue: string }
>('order/createOrder', async (ingredientIds, { rejectWithValue }) => {
  try {
    const response = await axios.post<TCreateOrderResponse>(ORDERS_URL, {
      ingredients: ingredientIds,
    });

    if (!response.data.success) {
      return rejectWithValue('Не удалось оформить заказ');
    }

    return response.data;
  } catch (error) {
    return rejectWithValue(getApiErrorMessage(error, 'Не удалось оформить заказ'));
  }
});
