import TodoItem from "./TodoItem";
export default function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div className="columns">
      {[false, true].map((done) => {
        const group = todos.filter((t) => t.done === done);
        return (
          <article key={String(done)}>
            <h2>
              {done ? "Выполнено" : "В работе"} · {group.length}
            </h2>
            {group.length === 0 ? (
              <p>Нет задач</p>
            ) : (
              <ul>
                {group.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    toggleTodo={toggleTodo}
                    deleteTodo={deleteTodo}
                  />
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
