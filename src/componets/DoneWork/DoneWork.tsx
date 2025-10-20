import { useDispatch } from "react-redux";

import Musorka from "../../assets/musorka.svg";
import { useAppSelector } from "../../store/hooks";
import { type Task, removeTask, toggelTask } from "../../store/taskSlice";

import styles from "./DoneWork.module.scss";

export const DoneWork = () => {
  const todos = useAppSelector((state) => state.todos.todo);
  const doneTodo = todos.filter((t) => t.actived);
  const dispatch = useDispatch();
  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <h4 className={styles.namesBlock}>Завершено - {doneTodo.length}</h4>
        <ul>
          {doneTodo
            .slice()
            .reverse()
            .map((task: Task) => (
              <li key={task.id} className={styles.listItems}>
                <p className={styles.itemsNames}>{task.text} </p>
                <div>
                  <input
                    type="checkbox"
                    checked={task.actived}
                    onChange={() => dispatch(toggelTask({ id: task.id }))}
                  />
                  <button
                    className=""
                    onClick={() => {
                      if (
                        window.confirm(
                          `Вы действительно хотите удалить ${task.text}?`,
                        )
                      ) {
                        dispatch(removeTask({ id: task.id }));
                      }
                    }}
                  >
                    <img src={Musorka} alt="кнопка удалить задачу" />
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
};
