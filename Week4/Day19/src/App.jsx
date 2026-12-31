import { useState } from 'react';
import ActionButton from './components/ActionButton.jsx';
import LoginForm from './components/LoginForm.jsx';
import TodoList from './components/TodoList.jsx';

export default function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <main className="page">
      <header className="topbar"><a className="brand" href="#top"><span className="brand-icon">19</span> React practice</a><span className="day-tag">WEEK 4 / DAY 19</span></header>
      <section className="hero" id="top"><p className="eyebrow">LEARN BY TESTING</p><h1>Make it work.<br /><em>Prove it works.</em></h1><p>Practice frontend testing with Vitest and React Testing Library. These tests interact with the page the way a person would.</p></section>
      <section className="workbench" aria-label="Practice components">
        <article className="panel"><p className="panel-number">01 / BUTTON</p><h2>Click and count</h2><p className="panel-copy">A small event test checks that a click updates visible state.</p><div className="counter"><span aria-live="polite">Clicked {clicks} {clicks === 1 ? 'time' : 'times'}</span><ActionButton onClick={() => setClicks((count) => count + 1)}>Click me</ActionButton></div></article>
        <article className="panel"><p className="panel-number">02 / LOGIN FORM</p><h2>Sign in locally</h2><p className="panel-copy">The form validates fields and reports a successful submit.</p><LoginForm /></article>
        <article className="panel todo-panel"><p className="panel-number">03 / TODO COMPONENT</p><h2>Keep a short list</h2><p className="panel-copy">Add an item, mark it complete, or remove it.</p><TodoList /></article>
      </section>
      <footer className="footer"><span>Day 19 learning lab</span><span>Frontend testing · React Testing Library</span></footer>
    </main>
  );
}
