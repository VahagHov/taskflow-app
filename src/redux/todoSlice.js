import { createSlice } from "@reduxjs/toolkit";

const TodoSlice = createSlice({
  name: "Todo",
  initialState: {
    todos: {},
    cart: [],
  },

  reducers: {
    addTodo(state, action) {
      const { text, date } = action.payload;
      if (state.todos[date]) {
        state.todos[date].push({ id: Date.now(), text, completed: false });
      } else {
        state.todos[date] = [{ id: Date.now(), text, completed: false }];
      }
    },

    onDelete(state, action) {
      const { id } = action.payload;
      for (const date in state.todos) {
        state.todos[date] = state.todos[date].filter((t) => t.id !== id);
        if (state.todos[date].length === 0) {
          delete state.todos[date];
        }
      }
    },

    addToCart(state, action) {
      const { id, date } = action.payload;
      const task = state.todos[date].find((t) => t.id === id);
      if (task) {
        state.cart.push({ ...task, date });
      }
    },
  },
});

export const { addTodo, onDelete, addToCart } = TodoSlice.actions;
export default TodoSlice.reducer;
