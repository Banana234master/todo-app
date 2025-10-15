import { type SubmitHandler, useForm } from "react-hook-form";

import styles from "./NewWork.module.scss";

interface myForm {
  newDo: string;
}

export const NewWork = () => {
  const { register, handleSubmit, watch } = useForm<myForm>();
  const value = watch("newDo");
  const onSubmit: SubmitHandler<myForm> = (data) => {
    console.log(data);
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
