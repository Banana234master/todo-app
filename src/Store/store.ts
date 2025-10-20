import { configureStore } from "@reduxjs/toolkit";

import taskReducer, { type Task } from "./taskSlice.ts";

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
