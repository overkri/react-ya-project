import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import { getApiErrorMessage } from '@utils/api-error';
import { INGREDIENTS_URL } from '@utils/url-constants';

import type { TIngredient } from '@utils/types';

type TIngredientsResponse = {
  success: boolean;
  data: TIngredient[];
};

type TIngredientsState = {
  ingredients: {
    items: TIngredient[];
    isLoading: boolean;
  };
};

export const fetchIngredients = createAsyncThunk<
  TIngredient[],
  void,
  { rejectValue: string }
>(
  'ingredients/fetchIngredients',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<TIngredientsResponse>(INGREDIENTS_URL);

      if (!response.data.success) {
        return rejectWithValue('Не удалось загрузить ингредиенты');
      }

      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        getApiErrorMessage(error, 'Не удалось загрузить ингредиенты')
      );
    }
  },
  {
    condition: (_, { getState }) => {
      const { ingredients } = getState() as TIngredientsState;

      return !ingredients.isLoading && ingredients.items.length === 0;
    },
  }
);
