import { createSlice } from "@reduxjs/toolkit";

const taskSlice = createSlice({
  name: "todos",
  initialState: {
    todo: [],
  },
  reducers: {
    addTask: (state, action) => {
      state.todo.push({
        id: action.payload.id,
        text: action.payload.text,
        actived: false,
      });
    },
    removeTask: (state, action) => {
      state.todo = state.todo.filter((t) => t.id !== action.payload.id);
    },
    toggelTask: (state, action) => {
      const task = state.todo.find((t) => t.id === action.payload.id);
      if (task) {
        task.actived = !task.actived;
      }
    },
  },
});
export const { addTask, removeTask, toggelTask } = taskSlice.actions;
export default taskSlice.reducer;
