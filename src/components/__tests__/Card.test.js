import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Card from '../Card';

describe('Card Component', () => {
  test('renders without crashing', () => {
    render(<Card title="Test Title">Test Content</Card>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('displays a custom title prop correctly', () => {
    render(<Card title="My Card Title">Content</Card>);
    expect(screen.getByText('My Card Title')).toBeInTheDocument();
  });
});
