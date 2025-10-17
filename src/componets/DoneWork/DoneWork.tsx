// import { useDispatch, useSelector } from "react-redux";
// import { type RootState } from "../../Store/store";
// import { type Task, removeTask, toggelTask } from "../../Store/taskSlisce";
import Musorka from "../../assets/musorka.svg";

import styles from "./DoneWork.module.scss";

export const DoneWork = () => {
  //   const todos = useSelector((state: RootState) => state.todos.todo);
  //   const dispatch = useDispatch();
  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h4 className={styles.namesBlock}>Завершено - X</h4>
        <ul>
          <li className={`${styles.listItems}`}>
            <p className={`${styles.itemsNames}`}>Освоить HTML и CSS</p>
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
