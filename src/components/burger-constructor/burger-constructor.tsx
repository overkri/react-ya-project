import {
  Button,
  ConstructorElement,
  CurrencyIcon,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';

import type { TConstructorItem } from '@utils/types';
import type * as React from 'react';

import styles from './burger-constructor.module.css';

type TBurgerConstructorProps = {
  items: TConstructorItem[];
  onRemove: (id: string) => void;
  onOpenOrder: () => void;
};

export const BurgerConstructor = ({
  items,
  onRemove,
  onOpenOrder,
}: TBurgerConstructorProps): React.JSX.Element => {
  const bun = items.find((item) => item.ingredient.type === 'bun');
  const fillings = items.filter((item) => item.ingredient.type !== 'bun');
  const totalPrice =
    fillings.reduce((sum, item) => sum + item.ingredient.price, 0) +
    (bun ? bun.ingredient.price * 2 : 0);

  return (
    <section className={styles.burger_constructor}>
      <div className={styles.bun_slot}>
        {bun ? (
          <ConstructorElement
            type="top"
            isLocked
            text={`${bun.ingredient.name} (верх)`}
            thumbnail={bun.ingredient.image_mobile}
            price={bun.ingredient.price}
          />
        ) : (
          <div className={[styles.placeholder, styles.placeholder_top].join(' ')}>
            Выберите булку
          </div>
        )}
      </div>
      <ul className={`${styles.fillings} custom-scroll`}>
        {fillings.map((item) => (
          <li key={item.id} className={styles.row}>
            <DragIcon type="secondary" />
            <ConstructorElement
              text={item.ingredient.name}
              thumbnail={item.ingredient.image_mobile}
              price={item.ingredient.price}
              handleClose={() => onRemove(item.id)}
            />
          </li>
        ))}
      </ul>
      <div className={styles.bun_slot}>
        {bun ? (
          <ConstructorElement
            type="bottom"
            isLocked
            text={`${bun.ingredient.name} (низ)`}
            thumbnail={bun.ingredient.image_mobile}
            price={bun.ingredient.price}
          />
        ) : (
          <div className={[styles.placeholder, styles.placeholder_bottom].join(' ')}>
            Выберите булку
          </div>
        )}
      </div>
      <div className={styles.footer}>
        <div className={styles.total}>
          <span className="text text_type_digits-medium">{totalPrice}</span>
          <CurrencyIcon type="primary" />
        </div>
        <Button
          type="primary"
          size="large"
          htmlType="button"
          onClick={onOpenOrder}
          extraClass={styles.order_button}
        >
          Оформить заказ
        </Button>
      </div>
    </section>
  );
};
