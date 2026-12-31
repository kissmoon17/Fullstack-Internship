import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import LoginForm from './LoginForm.jsx';

describe('LoginForm', () => {
  it('requires the name and email fields', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText('Name')).toBeRequired();
    expect(screen.getByLabelText('Email')).toBeRequired();
  });

  it('submits the entered account and shows a welcome message', async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn();
    render(<LoginForm onLogin={onLogin} />);

    await user.type(screen.getByLabelText('Name'), 'Riley Park');
    await user.type(screen.getByLabelText('Email'), 'riley@example.com');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(onLogin).toHaveBeenCalledWith({ name: 'Riley Park', email: 'riley@example.com' });
    expect(screen.getByRole('status')).toHaveTextContent('Welcome, Riley Park.');
  });
});
