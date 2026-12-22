import { useMemo, useState } from "react";

const initialTasks = [
  { id: 1, title: "Review React component patterns", category: "Learning", due: "Today", done: true },
  { id: 2, title: "Build the task board interface", category: "Project", due: "Today", done: false },
  { id: 3, title: "Practice array methods", category: "Learning", due: "Today", done: false },
  { id: 4, title: "Write a short progress update", category: "Personal", due: "Tomorrow", done: false },
];
const filters = ["All tasks", "Active", "Completed"];

function TaskRow({ task, onToggle, onDelete }) {
  return <li className={`task-row${task.done ? " is-done" : ""}`}>
    <button className="check-button" type="button" aria-label={`${task.done ? "Mark" : "Complete"} ${task.title}`} aria-pressed={task.done} onClick={() => onToggle(task.id)}>
      {task.done && <span aria-hidden="true">✓</span>}
    </button>
    <div className="task-copy"><span className="task-title">{task.title}</span><span className="task-meta">{task.category}<i />{task.due}</span></div>
    <button className="delete-button" type="button" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task.id)}>×</button>
  </li>;
}

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All tasks");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Learning");
  const [error, setError] = useState("");
  const remaining = tasks.filter((task) => !task.done).length;
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === "Active" ? !task.done : filter === "Completed" ? task.done : true), [tasks, filter]);

  function addTask(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) { setError("Add a task name to continue."); return; }
    setTasks((current) => [{ id: Date.now(), title: cleanTitle, category, due: "Today", done: false }, ...current]);
    setTitle(""); setError("");
  }
  function toggleTask(id) { setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task)); }
  function deleteTask(id) { setTasks((current) => current.filter((task) => task.id !== id)); }

  return <main className="app-shell">
    <header className="topbar"><a className="wordmark" href="#home" aria-label="Daylight home"><span className="sun-mark" aria-hidden="true">✳</span>daylight<span className="wordmark-dot">.</span></a><div className="date-chip"><span className="date-dot" /> YOUR DAILY SPACE</div><div className="avatar" aria-label="Your profile">A</div></header>
    <section className="workspace" aria-labelledby="heading">
      <div className="welcome"><div><p className="eyebrow">MONDAY, DECEMBER 22</p><h1 id="heading">Make room for<br/><em>what matters.</em></h1><p className="welcome-copy">A little progress adds up. Let’s make today count.</p></div><div className="sun-illustration" aria-hidden="true"><span>✳</span></div></div>
      <div className="overview"><div className="overview-label"><span className="overview-icon">↗</span><span>TODAY’S PROGRESS</span></div><div className="progress-row"><div className="progress-track" role="progressbar" aria-label="Tasks completed" aria-valuemin="0" aria-valuemax={tasks.length} aria-valuenow={tasks.length - remaining}><span style={{ width: `${tasks.length ? (tasks.length - remaining) / tasks.length * 100 : 0}%` }} /></div><strong>{tasks.length - remaining}<span> / {tasks.length}</span></strong></div><p>{remaining === 0 ? "Everything is wrapped up. Nice work!" : `${remaining} ${remaining === 1 ? "task" : "tasks"} left on your list`}</p></div>
      <section className="tasks-section" aria-labelledby="tasks-heading"><div className="section-head"><div><p className="eyebrow">YOUR PLAN</p><h2 id="tasks-heading">Today’s tasks <span>{tasks.length}</span></h2></div><span className="tiny-spark" aria-hidden="true">✦</span></div>
        <form className="add-form" onSubmit={addTask} noValidate><label className="sr-only" htmlFor="new-task">New task</label><span className="plus" aria-hidden="true">+</span><input id="new-task" value={title} onChange={(event) => { setTitle(event.target.value); if (error) setError(""); }} placeholder="Add a task to your day…" aria-describedby={error ? "task-error" : undefined} aria-invalid={Boolean(error)} /><label className="sr-only" htmlFor="task-category">Category</label><select id="task-category" value={category} onChange={(event) => setCategory(event.target.value)}><option>Learning</option><option>Project</option><option>Personal</option></select><button type="submit">Add task <span aria-hidden="true">↗</span></button></form>{error && <p className="form-error" id="task-error" role="alert">{error}</p>}
        <div className="task-toolbar"><div className="filter-tabs" role="group" aria-label="Filter tasks">{filters.map((item) => <button key={item} className={filter === item ? "selected" : ""} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}{item === "Active" && <span>{remaining}</span>}</button>)}</div><span className="list-count">{visibleTasks.length} {visibleTasks.length === 1 ? "item" : "items"}</span></div>
        {visibleTasks.length ? <ul className="task-list">{visibleTasks.map((task) => <TaskRow key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />)}</ul> : <div className="empty-state"><span aria-hidden="true">✧</span><strong>{filter === "Completed" ? "Nothing completed yet" : filter === "Active" ? "You’re all caught up" : "Your list is clear"}</strong><p>{filter === "Completed" ? "Check off a task when you finish it." : "Add a task above when something comes to mind."}</p></div>}
        <div className="list-footer"><span><span className="keyboard-key">↵</span> to add a task</span><span>One thing at a time <span className="footer-heart">♥</span></span></div>
      </section>
    </section>
    <footer className="page-footer"><span>DAY 15 <i>·</i> REACT STATE &amp; LISTS</span><span>MADE FOR A FRESH START <b>✳</b></span></footer>
  </main>;
}
