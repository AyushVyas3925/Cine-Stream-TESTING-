import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import Counter from '../Counter';

describe('Counter Component', () => {
  test('renders with initial value 0', () => {
    render(<Counter />);
    expect(screen.getByText('Counter: 0')).toBeInTheDocument();
  });

  test('when the Increment button is clicked, the displayed text must update to 1', async () => {
    render(<Counter />);
    const button = screen.getByText('Increment');
    await userEvent.click(button);
    expect(screen.getByText('Counter: 1')).toBeInTheDocument();
  });
});
