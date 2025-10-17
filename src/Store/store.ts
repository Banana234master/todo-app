import { configureStore } from "@reduxjs/toolkit";

import taskReducer, { type Task } from "./taskSlisce.ts";

interface RootState {
  todos: {
    todo: Task[];
  };
}
export const store = configureStore({
  reducer: {
    todos: taskReducer,
  },
});
export type { RootState };
