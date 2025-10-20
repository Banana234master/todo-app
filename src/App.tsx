import { Provider } from "react-redux";

import { DoneWork } from "./components/DoneWork/DoneWork.js";
import { NewWork } from "./components/NewWork/NewWork.js";
import { ToDo } from "./components/ToDo/ToDo.js";
import { store } from "./store/store.ts";

export const App = () => {
  return (
    <Provider store={store}>
      <main>
        <NewWork />
        <ToDo />
        <DoneWork />
      </main>
    </Provider>
  );
};
