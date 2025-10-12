import Krest from "../../assets/krest.svg";

import styles from "./NewWork.module.scss";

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
