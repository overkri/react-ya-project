import axios, { isAxiosError } from 'axios';
import { useState, useEffect } from 'react';

import { INGREDIENTS_URL } from '@utils/url-constants.ts';

import type { TIngredient } from '@utils/types.ts';

type TIngredientsResponse = {
  success: boolean;
  data: TIngredient[];
};

type TUseIngredientsResult = {
  ingredients: TIngredient[];
  isLoading: boolean;
  error: string | null;
};

function useIngredients(): TUseIngredientsResult {
  const [ingredientsList, setIngredients] = useState<TIngredient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchIngredients = async (): Promise<void> => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get<TIngredientsResponse>(INGREDIENTS_URL);
        setIngredients(response.data.data);
      } catch (err) {
        if (isAxiosError(err)) {
          if (err.response) {
            setError(`Ошибка сервера: ${err.response.status}`);
          } else if (err.request) {
            setError('Нет ответа от сервера. Проверьте подключение.');
          } else {
            setError(`Ошибка: ${err.message}`);
          }
        } else setError('Неизвестная ошибка');
      } finally {
        setIsLoading(false);
      }
    };
    void fetchIngredients();
  }, []);

  return { ingredients: ingredientsList, isLoading, error };
}

export default useIngredients;
