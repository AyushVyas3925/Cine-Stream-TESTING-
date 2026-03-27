import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DataFetcher from '../DataFetcher';

describe('DataFetcher Component', () => {
  beforeEach(() => {
    // Clear mocks before each test
    if (typeof jest !== 'undefined') {
      jest.restoreAllMocks();
    }
  });

  test('handles the Loading... state initially', () => {
    // Mock fetch to return a promise that doesn't resolve immediately
    global.fetch = jest.fn(() => new Promise(() => {}));
    
    render(<DataFetcher />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  test('mocks API and displays the correct data title after loading', async () => {
    const mockData = { id: 1, title: 'Mocked Internship Task', content: 'This data is fake.' };
    
    // Mock fetch to return the mock data
    global.fetch = jest.fn().mockResolvedValue({
      json: jest.fn().mockResolvedValue(mockData),
    });

    render(<DataFetcher />);
    
    // Wait for the data to resolve and loading state to disappear
    const titleElement = await screen.findByText('Mocked Internship Task');
    expect(titleElement).toBeInTheDocument();
    expect(screen.getByText('This data is fake.')).toBeInTheDocument();
  });
});
