import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import {
  clearSelectedIngredient,
  selectSelectedIngredient,
} from '@services/ingredient-details/slice';
import { fetchIngredients } from '@services/ingredients/actions';
import {
  selectIngredients,
  selectIngredientsError,
  selectIngredientsLoading,
} from '@services/ingredients/slice';
import {
  clearOrder,
  selectOrderError,
  selectOrderLoading,
  selectOrderNumber,
} from '@services/order/slice';

import type { AppDispatch } from '@services/store';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  const dispatch = useDispatch<AppDispatch>();
  const ingredients = useSelector(selectIngredients);
  const isLoading = useSelector(selectIngredientsLoading);
  const ingredientsError = useSelector(selectIngredientsError);
  const selectedIngredient = useSelector(selectSelectedIngredient);
  const orderNumber = useSelector(selectOrderNumber);
  const isOrderLoading = useSelector(selectOrderLoading);
  const orderError = useSelector(selectOrderError);

  useEffect(() => {
    void dispatch(fetchIngredients());
  }, [dispatch]);

  const handleCloseIngredient = (): void => {
    dispatch(clearSelectedIngredient());
  };

  const handleCloseOrder = (): void => {
    dispatch(clearOrder());
  };

  const isOrderModalOpen = isOrderLoading || orderNumber !== null || orderError !== null;

  return (
    <div className={styles.app}>
      <AppHeader />
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <main className={`${styles.main} pl-5 pr-5`}>
        {isLoading ? (
          <Preloader />
        ) : ingredientsError ? (
          <p>{ingredientsError}</p>
        ) : (
          <>
            <BurgerIngredients ingredients={ingredients} />
            <BurgerConstructor />
          </>
        )}
      </main>
      {selectedIngredient && (
        <Modal title="Детали ингредиента" onClose={handleCloseIngredient}>
          <IngredientDetails ingredient={selectedIngredient} />
        </Modal>
      )}
      {isOrderModalOpen && (
        <Modal title={orderError ? 'Ошибка' : undefined} onClose={handleCloseOrder}>
          {isOrderLoading ? (
            <Preloader />
          ) : orderError ? (
            <p className="text text_type_main-default">{orderError}</p>
          ) : orderNumber !== null ? (
            <OrderDetails orderNumber={orderNumber} />
          ) : null}
        </Modal>
      )}
    </div>
  );
};

export default App;
