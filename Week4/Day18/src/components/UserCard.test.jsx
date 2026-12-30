import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UserCard from './UserCard.jsx';

const user = {
  id: 11,
  name: 'Ada Lovelace',
  username: 'ada',
  email: 'ada@example.com',
  website: 'ada.example.com',
  address: { city: 'London' },
  company: { name: 'Analytical Engines' },
};

describe('UserCard', () => {
  it('shows profile details and correctly linked contact actions', () => {
    render(<UserCard user={user} index={0} />);

    expect(screen.getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument();
    expect(screen.getByText('@ada')).toBeInTheDocument();
    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText('Analytical Engines')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ada@example.com' })).toHaveAttribute('href', 'mailto:ada@example.com');
    expect(screen.getByRole('link', { name: "Visit Ada Lovelace's website" })).toHaveAttribute('href', 'https://ada.example.com');
  });

  it('uses initials when a profile has no photo', () => {
    render(<UserCard user={user} index={0} />);
    expect(screen.getByText('AL')).toBeInTheDocument();
  });
});
