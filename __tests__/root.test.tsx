import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '../app/page';

// Mock next/navigation
const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Mock localStorage
const localStorageMock = (function () {
  let store: { [key: string]: string } = {};
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value.toString();
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('Home Page (root /)', () => {
  beforeEach(() => {
    localStorageMock.clear(); // Clear localStorage before each test
    mockPush.mockClear(); // Clear mock calls before each test
  });

  // Test Case 1: Redirects to /photos if Logged In
  test('redirects to /photos if logged in', () => {
    localStorageMock.setItem('isLoggedIn', 'true');
    render(<Home />);
    expect(mockPush).toHaveBeenCalledWith('/photos');
  });

  // Test Case 2: Redirects to /signin if Not Logged In
  test('redirects to /signin if not logged in', () => {
    localStorageMock.setItem('isLoggedIn', 'false'); // Explicitly not logged in
    render(<Home />);
    expect(mockPush).toHaveBeenCalledWith('/signin');

    localStorageMock.clear(); // No item
    mockPush.mockClear();
    render(<Home />);
    expect(mockPush).toHaveBeenCalledWith('/signin');
  });

  // Test Case 3: Renders null during redirection
  test('renders null during redirection', () => {
    localStorageMock.setItem('isLoggedIn', 'true'); // Doesn't matter if true or false, just that useEffect runs
    const { container } = render(<Home />);
    expect(container).toBeEmptyDOMElement();
  });
});