import { configureStore } from "@reduxjs/toolkit";

import taskReducer from "./taskSlisce.ts";

export const store = configureStore({
  reducer: {
    todos: taskReducer,
  },
});
