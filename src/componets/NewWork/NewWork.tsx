import Krest from "../../assets/krest.svg";

export const NewWork = () => {
  return (
    <section>
      <input type="text" placeholder="Новая задача" />
      <button>
        <img src={Krest} alt="крестик добавить" />
      </button>
    </section>
  );
};
