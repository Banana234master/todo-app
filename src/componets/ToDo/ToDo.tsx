import { useDispatch, useSelector } from "react-redux";

import Musorka from "../../assets/musorka.svg";
import { type RootState } from "../../store/store";
import { type Task, removeTask, toggelTask } from "../../store/taskSlice";

import styles from "./Todo.module.scss";

export const ToDo = () => {
  const todos = useSelector((state: RootState) =>
    state.todos.todo.filter((task) => !task.actived),
  );
  const dispatch = useDispatch();
  const taskList = todos.length;
  return (
    <div className={styles.container}>
      <section className={styles.section}>
        <div className={styles.namesBlock}>
          <h4>Список дел - {taskList}</h4>
        </div>
        <ul>
          {todos
            .slice()
            .reverse()
            .map((task: Task) => (
              <li key={task.id} className={styles.listItems}>
                <p className={styles.itemsNames}>{task.text}</p>
                <div>
                  <input
                    type="checkbox"
                    checked={task.actived}
                    onChange={() => dispatch(toggelTask({ id: task.id }))}
                  />
                  <button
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
