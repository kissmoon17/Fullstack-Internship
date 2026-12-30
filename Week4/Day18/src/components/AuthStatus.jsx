import { useAuth } from '../context/AuthContext.jsx';

export default function AuthStatus() {
  const { user } = useAuth();

  return (
    <div className="status-card">
      <span className={`status-icon${user ? ' is-online' : ''}`} aria-hidden="true">{user ? '✓' : '–'}</span>
      <div><p className="status-title">Nested status panel</p><p className="status-copy">{user ? `Logged in as ${user.name}` : 'No active user'}</p></div>
    </div>
  );
}
