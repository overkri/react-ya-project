import type { TIngredient } from '@utils/types';

import styles from './ingredient-details.module.css';

type TIngredientDetailsProps = {
  ingredient: TIngredient;
};

export const IngredientDetails = ({
  ingredient,
}: TIngredientDetailsProps): React.JSX.Element => (
  <div className={styles.details}>
    <img className={styles.image} src={ingredient.image_large} alt={ingredient.name} />
    <h3 className={`${styles.name} text text_type_main-medium`}>{ingredient.name}</h3>
    <ul className={styles.nutrition}>
      <li className={styles.nutrition_item}>
        <span className="text text_type_main-default text_color_inactive">
          Калории, ккал
        </span>
        <span className="text text_type_digits-default">{ingredient.calories}</span>
      </li>
      <li className={styles.nutrition_item}>
        <span className="text text_type_main-default text_color_inactive">Белки, г</span>
        <span className="text text_type_digits-default">{ingredient.proteins}</span>
      </li>
      <li className={styles.nutrition_item}>
        <span className="text text_type_main-default text_color_inactive">Жиры, г</span>
        <span className="text text_type_digits-default">{ingredient.fat}</span>
      </li>
      <li className={styles.nutrition_item}>
        <span className="text text_type_main-default text_color_inactive">
          Углеводы, г
        </span>
        <span className="text text_type_digits-default">{ingredient.carbohydrates}</span>
      </li>
    </ul>
  </div>
);
