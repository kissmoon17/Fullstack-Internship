import { useState } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  function addTodo(event) {
    event.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTodos((current) => [...current, { id: crypto.randomUUID(), title, completed: false }]);
    setText('');
  }

  function toggleTodo(id) {
    setTodos((current) => current.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  function removeTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  return (
    <div className="todo-list">
      <form className="todo-form" onSubmit={addTodo}>
        <label className="sr-only" htmlFor="todo-title">New todo</label>
        <input id="todo-title" value={text} onChange={(event) => setText(event.target.value)} placeholder="Add an item" />
        <button className="button button-dark" type="submit">Add</button>
      </form>
      {todos.length === 0 ? <p className="empty-state">Your list is empty. Add your first task.</p> : (
        <ul className="todo-items">
          {todos.map((todo) => <li key={todo.id} className={todo.completed ? 'is-complete' : ''}>
            <label><input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} /><span>{todo.title}</span></label>
            <button className="remove-button" type="button" aria-label={`Remove ${todo.title}`} onClick={() => removeTodo(todo.id)}>Remove</button>
          </li>)}
        </ul>
      )}
    </div>
  );
}
