import { CheckMarkIcon } from '@krgaa/react-developer-burger-ui-components';

import styles from './order-details.module.css';

type TOrderDetailsProps = {
  orderNumber: number;
};

export const OrderDetails = ({ orderNumber }: TOrderDetailsProps): React.JSX.Element => (
  <div className={styles.details}>
    <p className={`${styles.number} text text_type_digits-large`}>{orderNumber}</p>
    <p className={`${styles.label} text text_type_main-medium`}>идентификатор заказа</p>
    <CheckMarkIcon type="primary" className={styles.icon} />
    <p className={`${styles.status} text text_type_main-default`}>
      Ваш заказ начали готовить
    </p>
    <p className={`${styles.note} text text_type_main-default text_color_inactive`}>
      Дождитесь готовности на орбитальной станции
    </p>
  </div>
);
