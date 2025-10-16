import { type SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";

import { addTask } from "../../Store/taskSlisce";

import styles from "./NewWork.module.scss";

interface myForm {
  newDo: string;
}

export const NewWork = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, watch } = useForm<myForm>();
  const value = watch("newDo");
  const onSubmit: SubmitHandler<myForm> = (data) => {
    dispatch(addTask({ id: Date.now(), text: data.newDo }));
  };
  return (
    <section className={`${styles.container}`}>
      <form className={`${styles.NewWork}`} onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Новая задача"
          {...register("newDo", { required: true })}
          className={`${styles.writeTask}`}
        />
        <button
          type="submit"
          className={value === "" ? styles.Error : styles.addTask}
        ></button>
      </form>
    </section>
  );
};
