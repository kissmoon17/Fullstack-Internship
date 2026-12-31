import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import TodoList from './TodoList.jsx';

describe('TodoList', () => {
  it('adds, completes, and removes a todo', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await user.type(screen.getByRole('textbox', { name: 'New todo' }), 'Read the testing guide');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    const item = screen.getByRole('listitem');
    expect(within(item).getByText('Read the testing guide')).toBeInTheDocument();
    await user.click(within(item).getByRole('checkbox'));
    expect(item).toHaveClass('is-complete');
    await user.click(within(item).getByRole('button', { name: 'Remove Read the testing guide' }));
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});
