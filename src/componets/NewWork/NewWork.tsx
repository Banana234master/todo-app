import Krest from "../../assets/krest.svg";

import styles from "./NewWork.module.scss";

// если поле пустое кнопка не работает  проверять состояния input через useEffect
/* Добавляет контент, который введен в поле “Новая задача”.
   Кнопка должна быть отключена, если поле пустое. 
   Когда кнопка отключена она должна быть серого цвета,
    а при наведении на нее курсор должен становиться перечеркнутым. */

export const NewWork = () => {
  const handlerAddTask = () => {};
  return (
    <div className={`${styles.container}`}>
      <section className={`${styles.NewWork}`}>
        <input
          className={`${styles.writeTask}`}
          type="text"
          placeholder="Новая задача"
        />
        <button onClick={handlerAddTask} className={`${styles.addTask}`}>
          <img src={Krest} alt="крестик добавить" />
        </button>
      </section>
    </div>
  );
};
