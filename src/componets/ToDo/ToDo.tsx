import Musorka from "../../assets/musorka.svg";

import styles from "./Todo.module.scss";

export const ToDo = () => {
  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <div className={styles.namesBlock}>
          <h4>Список дел - X</h4>
        </div>
        <ul>
          <li className={`${styles.listItems}`}>
            <p className={`${styles.itemsNames}`}>Купить хлеб</p>
            <div>
              <input type="checkbox" name="" id="" />
              <img src={Musorka} alt="" />
            </div>
          </li>
          <li className={`${styles.listItems}`}>
            <p className={`${styles.itemsNames}`}>Помыть посуду</p>
            <div>
              <input type="checkbox" name="" id="" />
              <img src={Musorka} alt="кнопка удалить задачу" />
            </div>
          </li>
          <li className={`${styles.listItems}`}>
            <p className={`${styles.itemsNames}`}>Освоить JS</p>
            <div>
              <input type="checkbox" name="" id="" />
              <img src={Musorka} alt="" />
            </div>
          </li>
          <li className={`${styles.listItems}`}>
            <p className={`${styles.itemsNames}`}>Освоить React</p>
            <div>
              <input type="checkbox" name="" id="" />
              <img src={Musorka} alt="" />
            </div>
          </li>
        </ul>
      </section>
    </div>
  );
};
