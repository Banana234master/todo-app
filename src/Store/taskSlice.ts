import { createSlice } from "@reduxjs/toolkit";

export interface Task {
  id: number;
  text: string;
  actived: boolean;
}
interface TaskState {
  todo: Task[];
}
const taskSlice = createSlice({
  name: "todos",
  initialState: {
    todo: [],
  } as TaskState,
  reducers: {
    addTask: (state, action: { payload: { id: number; text: string } }) => {
      state.todo.push({
        id: action.payload.id,
        text: action.payload.text,
        actived: false,
      });
    },
    removeTask: (state, action: { payload: { id: number } }) => {
      state.todo = state.todo.filter((t) => t.id !== action.payload.id);
    },
    toggelTask: (state, action: { payload: { id: number } }) => {
      const task = state.todo.find((t) => t.id === action.payload.id);
      if (task) {
        task.actived = !task.actived;
      }
    },
  },
});
export const { addTask, removeTask, toggelTask } = taskSlice.actions;
export default taskSlice.reducer;
