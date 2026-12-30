import AuthStatus from './components/AuthStatus.jsx';
import Dashboard from './components/Dashboard.jsx';
import LoginForm from './components/LoginForm.jsx';
import { useAuth } from './context/AuthContext.jsx';

export default function App() {
  const { user } = useAuth();

  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top"><span className="brand-mark">C</span> Context Lab</a>
        <span className="topic-tag">WEEK 4 / DAY 18</span>
      </header>

      <section className="lesson" id="top">
        <div className="lesson-copy">
          <p className="eyebrow">REACT STATE MANAGEMENT</p>
          <h1>One login.<br /><em>Shared everywhere.</em></h1>
          <p className="intro-copy">Practice sharing authentication state with Context API, without passing props through every component.</p>
          <div className="topic-list" aria-label="Today's topics">
            <span>Context API</span><span>Auth state</span><span>Prop drilling</span>
          </div>
        </div>

        <section className="auth-card" aria-live="polite">
          <div className="card-topline"><span className={`state-dot${user ? ' is-online' : ''}`} /> AUTH STATE <span className="state-label">{user ? 'SIGNED IN' : 'SIGNED OUT'}</span></div>
          {user ? <Dashboard /> : <LoginForm />}
        </section>
      </section>

      <section className="concept-panel">
        <div><p className="eyebrow">NO PROP CHAIN</p><h2>Read shared state<br />where it’s needed.</h2></div>
        <p className="concept-copy">The login form updates the provider. The dashboard and status panel each read the same user directly from Context, so App does not pass the user through props.</p>
        <AuthStatus />
      </section>

      <footer className="site-footer"><span>Context Lab</span><span>Login state demo · No backend authentication</span></footer>
    </main>
  );
}
