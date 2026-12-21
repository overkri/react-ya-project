import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { TConstructorItem, TIngredient } from '@utils/types';

type TConstructorState = {
  bun: TIngredient | null;
  ingredients: TConstructorItem[];
};

type TMoveIngredientPayload = {
  fromIndex: number;
  toIndex: number;
};

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

export const constructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addIngredient: {
      reducer: (state, action: PayloadAction<TConstructorItem>) => {
        if (action.payload.ingredient.type === 'bun') {
          state.bun = action.payload.ingredient;
          return;
        }

        state.ingredients.push(action.payload);
      },
      prepare: (ingredient: TIngredient) => ({
        payload: {
          id: nanoid(),
          ingredient,
        },
      }),
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter((item) => item.id !== action.payload);
    },
    moveIngredient: (state, action: PayloadAction<TMoveIngredientPayload>) => {
      const { fromIndex, toIndex } = action.payload;
      const lastIndex = state.ingredients.length - 1;

      if (
        fromIndex === toIndex ||
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex > lastIndex ||
        toIndex > lastIndex
      ) {
        return;
      }

      const [movedItem] = state.ingredients.splice(fromIndex, 1);

      if (!movedItem) {
        return;
      }

      state.ingredients.splice(toIndex, 0, movedItem);
    },
  },
  selectors: {
    selectBun: (state) => state.bun,
    selectConstructorIngredients: (state) => state.ingredients,
    selectIngredientCounts: createSelector(
      [
        (state: TConstructorState): TIngredient | null => state.bun,
        (state: TConstructorState): TConstructorItem[] => state.ingredients,
      ],
      (bun, ingredients) => {
        const counts: Record<string, number> = {};

        if (bun) {
          counts[bun._id] = 2;
        }

        ingredients.forEach(({ ingredient }) => {
          counts[ingredient._id] = (counts[ingredient._id] ?? 0) + 1;
        });

        return counts;
      }
    ),
    selectTotalPrice: createSelector(
      [
        (state: TConstructorState): TIngredient | null => state.bun,
        (state: TConstructorState): TConstructorItem[] => state.ingredients,
      ],
      (bun, ingredients) => {
        const bunPrice = bun ? bun.price * 2 : 0;
        const fillingsPrice = ingredients.reduce(
          (sum, item) => sum + item.ingredient.price,
          0
        );

        return bunPrice + fillingsPrice;
      }
    ),
  },
});

export const { addIngredient, removeIngredient, moveIngredient } =
  constructorSlice.actions;

export const {
  selectBun,
  selectConstructorIngredients,
  selectIngredientCounts,
  selectTotalPrice,
} = constructorSlice.selectors;
