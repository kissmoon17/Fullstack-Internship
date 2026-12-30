import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard">
      <p className="card-kicker">YOU’RE SIGNED IN</p>
      <div className="welcome-row"><div className="avatar" aria-hidden="true">{user.name.slice(0, 1).toUpperCase()}</div><div><h2>Welcome, {user.name}.</h2><p className="card-description">Your login state is available across the app.</p></div></div>
      <div className="account-row"><span>EMAIL</span><strong>{user.email}</strong></div>
      <button className="button button-quiet logout-button" type="button" onClick={logout}>Sign out</button>
    </div>
  );
}
