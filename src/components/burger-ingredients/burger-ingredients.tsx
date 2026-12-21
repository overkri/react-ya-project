import { Counter, CurrencyIcon, Tab } from '@krgaa/react-developer-burger-ui-components';
import { useRef, useState } from 'react';
import { useDrag } from 'react-dnd';
import { useDispatch, useSelector } from 'react-redux';

import { addIngredient, selectIngredientCounts } from '@services/constructor/slice';
import { setSelectedIngredient } from '@services/ingredient-details/slice';
import { INGREDIENT_DRAG_TYPE } from '@utils/dnd';

import type { AppDispatch } from '@services/store';
import type { TIngredientDragItem } from '@utils/dnd';
import type { TIngredient, TIngredientType } from '@utils/types';
import type { ReactElement } from 'react';

import styles from './burger-ingredients.module.css';

type TBurgerIngredientsProps = {
  ingredients: TIngredient[];
};

type TIngredientGroup = {
  title: string;
  type: TIngredientType;
};

type TIngredientGroupProps = {
  ingredients: TIngredient[];
  groupName: TIngredientType;
  counts: Record<string, number>;
  onSelectIngredient: (ingredient: TIngredient) => void;
};

type TIngredientCardProps = {
  ingredient: TIngredient;
  count: number;
  onSelect: (ingredient: TIngredient) => void;
};

const INGREDIENT_GROUPS: TIngredientGroup[] = [
  { title: 'Булки', type: 'bun' },
  { title: 'Соусы', type: 'sauce' },
  { title: 'Начинки', type: 'main' },
];

function IngredientCard({
  ingredient,
  count,
  onSelect,
}: Readonly<TIngredientCardProps>): ReactElement {
  const [{ isDragging }, dragRef] = useDrag<
    TIngredientDragItem,
    void,
    { isDragging: boolean }
  >(
    () => ({
      type: INGREDIENT_DRAG_TYPE,
      item: { ingredient },
      collect: (monitor): { isDragging: boolean } => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [ingredient]
  );

  return (
    <li
      className={[styles.element, isDragging ? styles.element_dragging : ''].join(' ')}
    >
      <div className={styles.image_wrapper}>
        <button
          ref={dragRef}
          className={styles.image_button}
          type="button"
          onClick={() => onSelect(ingredient)}
          aria-label={ingredient.name}
        >
          <img src={ingredient.image} alt={ingredient.name} draggable={false} />
        </button>
        {count > 0 && <Counter count={count} />}
      </div>
      <div
        className={['text text_type_digits-default', styles.sole_ingredient].join(' ')}
      >
        {ingredient.price}
        <CurrencyIcon type="primary" />
      </div>
      {ingredient.name}
    </li>
  );
}

function IngredientGroup({
  ingredients,
  groupName,
  counts,
  onSelectIngredient,
}: Readonly<TIngredientGroupProps>): ReactElement {
  return (
    <ul className={[styles.pair, styles.burger_ingredients].join(' ')}>
      {ingredients
        .filter((ingredient) => ingredient.type === groupName)
        .map((ingredient) => (
          <IngredientCard
            key={ingredient._id}
            ingredient={ingredient}
            count={counts[ingredient._id] ?? 0}
            onSelect={onSelectIngredient}
          />
        ))}
    </ul>
  );
}

export const BurgerIngredients = ({
  ingredients,
}: TBurgerIngredientsProps): React.JSX.Element => {
  const dispatch = useDispatch<AppDispatch>();
  const counts = useSelector(selectIngredientCounts);
  const [activeTab, setActiveTab] = useState<TIngredientType>('bun');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const headingRefs = useRef<
    Partial<Record<TIngredientType, HTMLHeadingElement | null>>
  >({});

  const handleSelectIngredient = (ingredient: TIngredient): void => {
    dispatch(addIngredient(ingredient));
    dispatch(setSelectedIngredient(ingredient));
  };

  const handleScroll = (): void => {
    const scrollArea = scrollAreaRef.current;

    if (!scrollArea) {
      return;
    }

    const containerTop = scrollArea.getBoundingClientRect().top;
    let closestType: TIngredientType = INGREDIENT_GROUPS[0].type;
    let closestDistance = Number.POSITIVE_INFINITY;

    INGREDIENT_GROUPS.forEach(({ type }) => {
      const heading = headingRefs.current[type];

      if (!heading) {
        return;
      }

      const distance = Math.abs(heading.getBoundingClientRect().top - containerTop);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestType = type;
      }
    });

    setActiveTab(closestType);
  };

  const handleTabClick = (type: TIngredientType): void => {
    setActiveTab(type);

    const scrollArea = scrollAreaRef.current;
    const heading = headingRefs.current[type];

    if (!scrollArea || !heading) {
      return;
    }

    const containerTop = scrollArea.getBoundingClientRect().top;
    const headingTop = heading.getBoundingClientRect().top;

    scrollArea.scrollTo({
      top: scrollArea.scrollTop + headingTop - containerTop,
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.burger_ingredients}>
      <nav className={styles.panel}>
        <ul className={styles.menu}>
          {INGREDIENT_GROUPS.map((group) => (
            <li key={group.type} className={styles.menu_item}>
              <Tab
                value={group.type}
                active={activeTab === group.type}
                onClick={() => handleTabClick(group.type)}
              >
                {group.title}
              </Tab>
            </li>
          ))}
        </ul>
      </nav>
      <div
        ref={scrollAreaRef}
        className={`${styles.scroll_area} custom-scroll`}
        onScroll={handleScroll}
      >
        {INGREDIENT_GROUPS.map((group) => (
          <section key={group.type} id={group.type}>
            <h2
              ref={(node) => {
                headingRefs.current[group.type] = node;
              }}
            >
              {group.title}
            </h2>
            <IngredientGroup
              ingredients={ingredients}
              groupName={group.type}
              counts={counts}
              onSelectIngredient={handleSelectIngredient}
            />
          </section>
        ))}
      </div>
    </section>
  );
};
