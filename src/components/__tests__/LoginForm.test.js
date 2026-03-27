import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import LoginForm from '../LoginForm';

describe('LoginForm Component', () => {
  test('renders the form correctly', () => {
    render(<LoginForm />);
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  test('a user can type text into the Username input field, and the input value updates', async () => {
    render(<LoginForm />);
    const input = screen.getByLabelText('Username');
    await userEvent.type(input, 'testuser');
    expect(input.value).toBe('testuser');
  });
});
