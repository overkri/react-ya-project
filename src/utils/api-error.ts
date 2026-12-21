import { isAxiosError } from 'axios';

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (isAxiosError<{ message?: string }>(error)) {
    const message = error.response?.data?.message;

    if (message) {
      return message;
    }

    if (error.response) {
      return `Ошибка сервера: ${error.response.status}`;
    }

    if (error.request) {
      return 'Нет ответа от сервера. Проверьте подключение.';
    }

    return `Ошибка: ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
