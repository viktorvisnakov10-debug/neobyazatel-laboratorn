export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => toggleTodo(todo.id)}
        />
        <span>{todo.text}</span>
      </label>
      <button
        aria-label={"Удалить " + todo.text}
        onClick={() => deleteTodo(todo.id)}
      >
        Удалить
      </button>
    </li>
  );
}
