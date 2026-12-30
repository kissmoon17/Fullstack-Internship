import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginForm() {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    login(name.trim(), email.trim());
  }

  return (
    <>
      <p className="card-kicker">WELCOME BACK</p>
      <h2>Sign in to the demo</h2>
      <p className="card-description">Enter a name and email to set the shared login state.</p>
      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" placeholder="e.g. Alex Morgan" required value={name} onChange={(event) => setName(event.target.value)} />
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="alex@example.com" required value={email} onChange={(event) => setEmail(event.target.value)} />
        <button className="button button-dark" type="submit">Sign in <span aria-hidden="true">→</span></button>
      </form>
    </>
  );
}
