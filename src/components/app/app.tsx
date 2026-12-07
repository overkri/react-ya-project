import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import useIngredients from '@utils/use-ingredients.tsx';

import type { TConstructorItem, TIngredient } from '@utils/types.ts';

import styles from './app.module.css';

type TOrderModal = 'details' | 'error' | null;

export const App = (): React.JSX.Element => {
  const { ingredients, isLoading, error } = useIngredients();
  const [constructorItems, setConstructorItems] = useState<TConstructorItem[]>([]);
  const [selectedIngredient, setSelectedIngredient] = useState<TIngredient | null>(null);
  const [orderModal, setOrderModal] = useState<TOrderModal>(null);

  const handleAddIngredient = (ingredient: TIngredient): void => {
    setConstructorItems((prev) => addIngredient(ingredient, prev));
  };

  const handleRemoveItem = (id: string): void => {
    setConstructorItems((prev) => removeItem(id, prev));
  };

  const handleOpenIngredient = (ingredient: TIngredient): void => {
    setSelectedIngredient(ingredient);
  };

  const handleCloseIngredient = (): void => {
    setSelectedIngredient(null);
  };

  const handleOpenOrder = (): void => {
    const hasBun = constructorItems.some((item) => item.ingredient.type === 'bun');

    setOrderModal(hasBun ? 'details' : 'error');
  };

  const handleCloseOrder = (): void => {
    setOrderModal(null);
  };

  return (
    <div className={styles.app}>
      <AppHeader />
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <main className={`${styles.main} pl-5 pr-5`}>
        {isLoading ? (
          <Preloader />
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <BurgerIngredients
              ingredients={ingredients}
              onAddIngredient={handleAddIngredient}
              onOpenIngredient={handleOpenIngredient}
              constructorItems={constructorItems}
            />
            <BurgerConstructor
              items={constructorItems}
              onRemove={handleRemoveItem}
              onOpenOrder={handleOpenOrder}
            />
          </>
        )}
      </main>
      {selectedIngredient && (
        <Modal title="Детали ингредиента" onClose={handleCloseIngredient}>
          <IngredientDetails ingredient={selectedIngredient} />
        </Modal>
      )}
      {orderModal === 'details' && (
        <Modal onClose={handleCloseOrder}>
          <OrderDetails />
        </Modal>
      )}
      {orderModal === 'error' && (
        <Modal title="Ошибка" onClose={handleCloseOrder}>
          <p className="text text_type_main-default">Вы не выбрали булку</p>
        </Modal>
      )}
    </div>
  );
};

function addIngredient(
  ingredient: TIngredient,
  constructorList: TConstructorItem[]
): TConstructorItem[] {
  if (ingredient.type === 'bun') {
    const fillings = constructorList.filter(
      (constructorItem) => constructorItem.ingredient.type !== 'bun'
    );

    return [
      { id: crypto.randomUUID(), ingredient },
      ...fillings,
      { id: crypto.randomUUID(), ingredient },
    ];
  }

  const hasBun = constructorList.some(
    (constructorItem) => constructorItem.ingredient.type === 'bun'
  );
  const newItem = { id: crypto.randomUUID(), ingredient };

  if (!hasBun) {
    return [...constructorList, newItem];
  }

  return [
    ...constructorList.slice(0, constructorList.length - 1),
    newItem,
    constructorList[constructorList.length - 1],
  ];
}

function removeItem(
  id: string,
  constructorList: TConstructorItem[]
): TConstructorItem[] {
  const item = constructorList.find((constructorItem) => constructorItem.id === id);

  if (!item || item.ingredient.type === 'bun') {
    return constructorList;
  }

  return constructorList.filter((constructorItem) => constructorItem.id !== id);
}

export default App;
