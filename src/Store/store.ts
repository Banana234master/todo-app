import { configureStore } from "@reduxjs/toolkit";

import taskReducer, { type Task } from "./taskSlisce.ts";

export interface RootState {
  todos: {
    todo: Task[];
  };
}
export const store = configureStore({
  reducer: {
    todos: taskReducer,
  },
});
