import {
  CheckMarkIcon,
  Counter,
  CurrencyIcon,
  Tab,
} from '@krgaa/react-developer-burger-ui-components';
import { type ReactElement, useState } from 'react';

import type { TConstructorItem, TIngredient } from '@utils/types';

import styles from './burger-ingredients.module.css';

type TBurgerIngredientsProps = {
  ingredients: TIngredient[];
  onAddIngredient: (ingredient: TIngredient) => void;
  onOpenIngredient: (ingredient: TIngredient) => void;
  constructorItems: TConstructorItem[];
};

type TIngredientGroupProps = {
  ingredients: TIngredient[];
  groupName: string;
  onAddIngredient: (ingredient: TIngredient) => void;
  onOpenIngredient: (ingredient: TIngredient) => void;
  constructorItems: TConstructorItem[];
};

function IngredientGroup({
  ingredients,
  groupName,
  onAddIngredient,
  onOpenIngredient,
  constructorItems,
}: Readonly<TIngredientGroupProps>): ReactElement {
  const handleIngredientClick = (ingredient: TIngredient): void => {
    onAddIngredient(ingredient);
    onOpenIngredient(ingredient);
  };

  return (
    <ul className={[styles.pair, styles.burger_ingredients].join(' ')}>
      {ingredients
        .filter((ingredient) => ingredient.type === groupName)
        .map((ingredient) => {
          const count = constructorItems.filter(
            (constructorItem) => constructorItem.ingredient._id === ingredient._id
          ).length;
          const isSelected = count > 0;

          return (
            <li key={ingredient._id} className={styles.element}>
              <div className={styles.image_wrapper}>
                <button
                  className={styles.image_button}
                  type="button"
                  onClick={() => handleIngredientClick(ingredient)}
                  aria-label={ingredient.name}
                >
                  <img src={ingredient.image} alt={ingredient.name} />
                </button>
                {ingredient.type === 'bun' && isSelected && (
                  <span
                    className={styles.selectedMark}
                    role="img"
                    aria-label="Булка выбрана"
                  >
                    <CheckMarkIcon type="primary" />
                  </span>
                )}
                {ingredient.type !== 'bun' && isSelected && <Counter count={count} />}
              </div>
              <div
                className={[
                  'text text_type_digits-default',
                  styles.sole_ingredient,
                ].join(' ')}
              >
                {ingredient.price}
                <CurrencyIcon type="primary" />
              </div>
              {ingredient.name}
            </li>
          );
        })}
    </ul>
  );
}

export const BurgerIngredients = ({
  ingredients,
  onAddIngredient,
  onOpenIngredient,
  constructorItems,
}: TBurgerIngredientsProps): React.JSX.Element => {
  const [activeTab, setActiveTab] = useState('bun');
  const groups = [
    { title: 'Булки', type: 'bun' },
    { title: 'Соусы', type: 'sauce' },
    { title: 'Начинки', type: 'main' },
  ];

  return (
    <section className={styles.burger_ingredients}>
      <nav className={styles.panel}>
        <ul className={styles.menu}>
          <li className={styles.menu_item}>
            <Tab
              value="bun"
              active={activeTab === 'bun'}
              onClick={() => {
                setActiveTab('bun');
                document.getElementById('bun')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Булки
            </Tab>
          </li>
          <li className={styles.menu_item}>
            <Tab
              value="sauce"
              active={activeTab === 'sauce'}
              onClick={() => {
                setActiveTab('sauce');
                document.getElementById('sauce')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Соусы
            </Tab>
          </li>
          <li className={styles.menu_item}>
            <Tab
              value="main"
              active={activeTab === 'main'}
              onClick={() => {
                setActiveTab('main');
                document.getElementById('main')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Начинки
            </Tab>
          </li>
        </ul>
      </nav>
      <div className={`${styles.scroll_area} custom-scroll`}>
        {groups.map((group) => (
          <section key={group.type} id={group.type}>
            <h2>{group.title}</h2>
            <IngredientGroup
              ingredients={ingredients}
              groupName={group.type}
              onAddIngredient={onAddIngredient}
              onOpenIngredient={onOpenIngredient}
              constructorItems={constructorItems}
            />
          </section>
        ))}
      </div>
    </section>
  );
};
