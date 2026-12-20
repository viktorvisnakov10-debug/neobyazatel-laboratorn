import { useState } from "react";
export default function TodoForm({ handleAddTodo }) {
  const [text, setText] = useState("");
  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        handleAddTodo(text.trim());
        setText("");
      }}
    >
      <input
        aria-label="Новая задача"
        placeholder="Что нужно сделать?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={140}
        required
      />
      <button disabled={!text.trim()}>Добавить</button>
    </form>
  );
}
