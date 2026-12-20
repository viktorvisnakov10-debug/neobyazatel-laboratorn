import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Подготовить примеры для защиты", done: false },
    { id: 2, text: "Оформить портфолио", done: true },
  ]);
  function handleAddTodo(text) {
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
    ]);
  }
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }
  return (
    <main>
      <small>ВИКТОР ВИШНЯКОВ / БРПО-262</small>
      <h1>Мои задачи</h1>
      <TodoForm handleAddTodo={handleAddTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </main>
  );
}
