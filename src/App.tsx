import { Provider } from "react-redux";

import { DoneWork } from "./componets/DoneWork/DoneWork.js";
import { NewWork } from "./componets/NewWork/NewWork.js";
import { ToDo } from "./componets/ToDo/ToDo.js";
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
