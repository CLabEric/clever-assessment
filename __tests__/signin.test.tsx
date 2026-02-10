import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SignInPage from '../app/signin/page'; // Adjust path if necessary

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

describe('SignInPage', () => {
  beforeEach(() => {
    localStorageMock.clear(); // Clear localStorage before each test
    mockPush.mockClear(); // Clear mock calls before each test
  });

  // Test Case 1: Initial Render
  test('renders sign-in form elements', () => {
    render(<SignInPage />);

    expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  // Test Case 2: Successful Spoofed Login
  test('sets isLoggedIn in localStorage and redirects to /photos on form submission', () => {
    render(<SignInPage />);

    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'testpass' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(localStorageMock.setItem).toHaveBeenCalledWith('isLoggedIn', 'true');
    expect(mockPush).toHaveBeenCalledWith('/photos');
  });

  // Test Case 3: Redirect if Already Logged In
  test('redirects to /photos if already logged in', () => {
    localStorageMock.setItem('isLoggedIn', 'true'); // Simulate being logged in
    render(<SignInPage />);

    expect(mockPush).toHaveBeenCalledWith('/photos');
  });

  // Test Case 4: Does not redirect if not logged in
  test('does not redirect if not logged in initially', () => {
    localStorageMock.setItem('isLoggedIn', 'false'); // Explicitly not logged in
    render(<SignInPage />);
    expect(mockPush).not.toHaveBeenCalled();

    localStorageMock.clear(); // No item
    render(<SignInPage />);
    expect(mockPush).not.toHaveBeenCalled();
  });
});