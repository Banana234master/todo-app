import Krest from "../../assets/krest.svg";

import styles from "./NewWork.module.scss";

/* Добавляет контент, который введен в поле “Новая задача”.
   Кнопка должна быть отключена, если поле пустое. 
   Когда кнопка отключена она должна быть серого цвета,
    а при наведении на нее курсор должен становиться перечеркнутым. */

export const NewWork = () => {
  return (
    <div className={`${styles.container}`}>
      <section className={`${styles.NewWork}`}>
        <input
          className={`${styles.writeTask}`}
          type="text"
          placeholder="Новая задача"
        />
        <button className={`${styles.addTask}`}>
          <img src={Krest} alt="крестик добавить" />
        </button>
      </section>
    </div>
  );
};
