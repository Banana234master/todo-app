import { Provider } from "react-redux";

import { store } from "./Store/store.ts";
import { DoneWork } from "./componets/DoneWork/DoneWork.js";
import { NewWork } from "./componets/NewWork/NewWork.js";
import { ToDo } from "./componets/ToDo/ToDo.js";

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
