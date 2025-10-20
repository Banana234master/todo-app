import { type SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import { addTask } from "../../store/taskSlice";

import styles from "./NewWork.module.scss";

interface myForm {
  newDo: string;
}

export const NewWork = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, watch, reset } = useForm<myForm>();
  const value = watch("newDo");
  const onSubmit: SubmitHandler<myForm> = (data) => {
    dispatch(addTask({ id: Date.now(), text: data.newDo }));
    reset();
  };
  return (
    <section className={`${styles.container}`}>
      <form className={`${styles.newWork}`} onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Новая задача"
          {...register("newDo", { required: true })}
          className={`${styles.writeTask}`}
        />
        <button
          type="submit"
          className={`${value === "" ? styles.error : styles.addTask} ${styles.addButton}`}
        ></button>
      </form>
    </section>
  );
};
