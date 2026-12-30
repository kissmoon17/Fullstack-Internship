import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Header from '../components/Header.jsx';
import { ThemeProvider } from './ThemeContext.jsx';

describe('ThemeProvider', () => {
  it('shares theme state and toggles between light and dark', async () => {
    const user = userEvent.setup();
    render(<ThemeProvider><Header onRefresh={() => {}} loading={false} /></ThemeProvider>);

    const app = document.querySelector('.app');
    expect(app).toHaveAttribute('data-theme', 'light');
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(app).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
  });

  it('disables refresh while a request is in progress', () => {
    render(<ThemeProvider><Header onRefresh={() => {}} loading /></ThemeProvider>);
    expect(screen.getByRole('button', { name: /Loading/i })).toBeDisabled();
  });
});
