import { useState } from 'react';

export default function LoginForm({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const account = { name: name.trim(), email: email.trim() };
    onLogin?.(account);
    setMessage(`Welcome, ${account.name}.`);
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label htmlFor="login-name">Name</label>
      <input id="login-name" name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
      <label htmlFor="login-email">Email</label>
      <input id="login-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
      <button className="button button-dark" type="submit">Sign in <span aria-hidden="true">→</span></button>
      {message && <p className="success" role="status">{message}</p>}
    </form>
  );
}
