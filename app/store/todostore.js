import { create } from "zustand";

const useTodoStore = create((set) => ({
  todos: [],

  addTodo: (text) =>
    set((state) => ({
      todos: [...state.todos, { id: Date.now(), text }],
    })),

  updateTodo: (id, newText) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, text: newText } : t
      ),
    })),

  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
}));

export default useTodoStore;
