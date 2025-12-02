import { useReducer, useState } from "react";

type Todo = { id: string; title: string; done: boolean };

type TodoAction =
  | { type: "ADD"; title: string }
  | { type: "TOGGLE"; id: string }
  | { type: "REMOVE"; id: string };

function todosReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now().toString(), title: action.title, done: false },
      ];
    case "TOGGLE":
      return state.map((item) =>
        item.id === action.id ? { ...item, done: !item.done } : item
      );
    case "REMOVE":
      return state.filter((item) => item.id !== action.id);
    default:
      return state;
  }
}

export function useTodos() {
  const [items, dispatch] = useReducer(todosReducer, [] as Todo[]);
  const [input, setInput] = useState("");

  const addItem = () => {
    const title = input.trim();
    if (!title) return;
    dispatch({ type: "ADD", title });
    setInput("");
  };

  const toggleDone = (id: string) => {
    dispatch({ type: "TOGGLE", id });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE", id });
  };

  return {
    items,
    input,
    setInput,
    addItem,
    toggleDone,
    removeItem,
  };
}
