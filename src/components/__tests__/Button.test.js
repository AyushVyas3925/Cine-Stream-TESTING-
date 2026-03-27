import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from '../Button';

describe('Button Component', () => {
  test('renders without crashing', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  test('displays the correct children (text) passed to it', () => {
    render(<Button>Submit</Button>);
    expect(screen.getByText('Submit')).toBeInTheDocument();
  });
});
