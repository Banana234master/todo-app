import { useDispatch, useSelector } from "react-redux";

import { type RootState } from "../../Store/store";
import { type Task, removeTask, toggelTask } from "../../Store/taskSlisce";
import Musorka from "../../assets/musorka.svg";

import styles from "./DoneWork.module.scss";

export const DoneWork = () => {
  const todos = useSelector((state: RootState) => state.todos.todo);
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
              <li className={`${styles.listItems}`}>
                <p className={`${styles.itemsNames}`}>{task.text} </p>
                <div>
                  <input
                    type="checkbox"
                    checked={task.actived}
                    onChange={() => dispatch(toggelTask({ id: task.id }))}
                  />
                  <img
                    src={Musorka}
                    alt="кнопка удалить задачу"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Вы действительно хотите удалить ${task.text}?`,
                        )
                      ) {
                        dispatch(removeTask({ id: task.id }));
                      }
                    }}
                  />
                </div>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
};
