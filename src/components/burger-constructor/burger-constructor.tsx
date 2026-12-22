import {
  Button,
  ConstructorElement,
  CurrencyIcon,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useDrag, useDrop } from 'react-dnd';

import { useAppDispatch, useAppSelector } from '@hooks/redux';
import {
  addIngredient,
  moveIngredient,
  removeIngredient,
  selectBun,
  selectConstructorIngredients,
  selectTotalPrice,
} from '@services/constructor/slice';
import { createOrder } from '@services/order/actions';
import { selectOrderLoading, setOrderError } from '@services/order/slice';
import { CONSTRUCTOR_INGREDIENT_DRAG_TYPE, INGREDIENT_DRAG_TYPE } from '@utils/dnd';

import type { TConstructorIngredientDragItem, TIngredientDragItem } from '@utils/dnd';
import type { TConstructorItem, TIngredient } from '@utils/types';
import type * as React from 'react';

import styles from './burger-constructor.module.css';

type TBunSlotProps = {
  bun: TIngredient | null;
  position: 'top' | 'bottom';
};

type TConstructorIngredientProps = {
  item: TConstructorItem;
  index: number;
};

function BunSlot({ bun, position }: Readonly<TBunSlotProps>): React.JSX.Element {
  const dispatch = useAppDispatch();
  const [{ isOver, canDrop }, dropRef] = useDrop<
    TIngredientDragItem,
    void,
    { isOver: boolean; canDrop: boolean }
  >(
    () => ({
      accept: INGREDIENT_DRAG_TYPE,
      canDrop: (item): boolean => item.ingredient.type === 'bun',
      drop: (item): void => {
        if (item.ingredient.type === 'bun') {
          dispatch(addIngredient(item.ingredient));
        }
      },
      collect: (monitor): { isOver: boolean; canDrop: boolean } => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    }),
    [dispatch]
  );
  const isDropActive = isOver && canDrop;
  const setBunRef = (node: HTMLDivElement | null): void => {
    dropRef(node);
  };

  return (
    <div ref={setBunRef} className={styles.bun_slot}>
      {bun ? (
        <ConstructorElement
          type={position}
          isLocked
          text={`${bun.name} (${position === 'top' ? 'верх' : 'низ'})`}
          thumbnail={bun.image_mobile}
          price={bun.price}
        />
      ) : (
        <div
          className={[
            styles.placeholder,
            position === 'top' ? styles.placeholder_top : styles.placeholder_bottom,
            isDropActive ? styles.placeholder_active : '',
          ].join(' ')}
        >
          Выберите булку
        </div>
      )}
    </div>
  );
}

function ConstructorIngredient({
  item,
  index,
}: Readonly<TConstructorIngredientProps>): React.JSX.Element {
  const dispatch = useAppDispatch();
  const [{ isDragging }, dragRef] = useDrag<
    TConstructorIngredientDragItem,
    void,
    { isDragging: boolean }
  >(
    () => ({
      type: CONSTRUCTOR_INGREDIENT_DRAG_TYPE,
      item: { id: item.id, index },
      collect: (monitor): { isDragging: boolean } => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [item.id, index]
  );
  const [, dropRef] = useDrop<TConstructorIngredientDragItem>(
    () => ({
      accept: CONSTRUCTOR_INGREDIENT_DRAG_TYPE,
      drop: (draggedItem): void => {
        if (draggedItem.index !== index) {
          dispatch(
            moveIngredient({
              fromIndex: draggedItem.index,
              toIndex: index,
            })
          );
        }
      },
    }),
    [dispatch, index]
  );

  const setRowRef = (node: HTMLLIElement | null): void => {
    dragRef(node);
    dropRef(node);
  };

  return (
    <li
      ref={setRowRef}
      className={[styles.row, isDragging ? styles.row_dragging : ''].join(' ')}
    >
      <DragIcon type="secondary" />
      <ConstructorElement
        text={item.ingredient.name}
        thumbnail={item.ingredient.image_mobile}
        price={item.ingredient.price}
        handleClose={() => dispatch(removeIngredient(item.id))}
      />
    </li>
  );
}

export const BurgerConstructor = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const bun = useAppSelector(selectBun);
  const fillings = useAppSelector(selectConstructorIngredients);
  const totalPrice = useAppSelector(selectTotalPrice);
  const isOrderLoading = useAppSelector(selectOrderLoading);
  const [{ isOver, canDrop }, fillingsDropRef] = useDrop<
    TIngredientDragItem,
    void,
    { isOver: boolean; canDrop: boolean }
  >(
    () => ({
      accept: INGREDIENT_DRAG_TYPE,
      canDrop: (item): boolean => item.ingredient.type !== 'bun',
      drop: (item): void => {
        if (item.ingredient.type !== 'bun') {
          dispatch(addIngredient(item.ingredient));
        }
      },
      collect: (monitor): { isOver: boolean; canDrop: boolean } => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    }),
    [dispatch]
  );
  const isFillingDropActive = isOver && canDrop;
  const setFillingsRef = (node: HTMLUListElement | null): void => {
    fillingsDropRef(node);
  };

  const handleCreateOrder = (): void => {
    if (!bun) {
      dispatch(setOrderError('Вы не выбрали булку'));
      return;
    }

    const ingredientIds = [
      bun._id,
      ...fillings.map((item) => item.ingredient._id),
      bun._id,
    ];

    void dispatch(createOrder(ingredientIds));
  };

  return (
    <section className={styles.burger_constructor}>
      <BunSlot bun={bun} position="top" />
      <ul
        ref={setFillingsRef}
        className={[
          styles.fillings,
          isFillingDropActive ? styles.fillings_active : '',
          'custom-scroll',
        ].join(' ')}
      >
        {fillings.length === 0 ? (
          <li className={styles.empty_fillings}>
            <div
              className={[
                styles.placeholder,
                isFillingDropActive ? styles.placeholder_active : '',
              ].join(' ')}
            >
              Выберите начинку
            </div>
          </li>
        ) : (
          fillings.map((item, index) => (
            <ConstructorIngredient key={item.id} item={item} index={index} />
          ))
        )}
      </ul>
      <BunSlot bun={bun} position="bottom" />
      <div className={styles.footer}>
        <div className={styles.total}>
          <span className="text text_type_digits-medium">{totalPrice}</span>
          <CurrencyIcon type="primary" />
        </div>
        <Button
          type="primary"
          size="large"
          htmlType="button"
          onClick={handleCreateOrder}
          disabled={isOrderLoading}
          extraClass={styles.order_button}
        >
          Оформить заказ
        </Button>
      </div>
    </section>
  );
};
