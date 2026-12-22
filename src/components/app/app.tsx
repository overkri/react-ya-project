import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import { useAppDispatch, useAppSelector } from '@hooks/redux';
import {
  clearSelectedIngredient,
  selectSelectedIngredient,
} from '@services/ingredient-details/slice';
import { fetchIngredients } from '@services/ingredients/actions';
import {
  selectIngredientsError,
  selectIngredientsLoading,
} from '@services/ingredients/slice';
import {
  clearOrder,
  selectOrderError,
  selectOrderLoading,
  selectOrderNumber,
} from '@services/order/slice';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectIngredientsLoading);
  const ingredientsError = useAppSelector(selectIngredientsError);
  const selectedIngredient = useAppSelector(selectSelectedIngredient);
  const orderNumber = useAppSelector(selectOrderNumber);
  const isOrderLoading = useAppSelector(selectOrderLoading);
  const orderError = useAppSelector(selectOrderError);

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
            <BurgerIngredients />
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
