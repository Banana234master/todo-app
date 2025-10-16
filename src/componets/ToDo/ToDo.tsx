import Musorka from "../../assets/musorka.svg";

import styles from "./Todo.module.scss";

/* Блок Список дел.
 После создания задачи она попадает в этот список.
  Список задач идет в порядке добавления:
   новые появляется вверху.
Каждый элемент списка должен содержать: 
чекбокс, название и кнопку “Удалить”
Заголовок должен соответствовать шаблону: “Список дел - X”,
 где X - количество элементов в списке. */
export const ToDo = () => {
  const taskList: number = 4;
  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <div className={styles.namesBlock}>
          <h4>Список дел - {taskList}</h4>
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
