import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PhotosPage from '../app/photos/page';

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

// Mock PhotoCard component to simplify testing PhotosPage
jest.mock('../components/PhotoCard', () => {
  // eslint-disable-next-line react/display-name
  return ({ photo, isLiked, onToggleLike }: any) => (
    <div data-testid={`photo-card-${photo.id}`}>
      <span>{photo.photographer}</span>
      <button onClick={() => onToggleLike(photo.id)} data-testid={`like-button-${photo.id}`}>
        {isLiked ? '★' : '☆'}
      </button>
    </div>
  );
});

describe('PhotosPage', () => {
  const MOCK_PHOTOS_DATA = {
    photos: [
      { id: 1, photographer: 'Photographer 1', src: { small: 'url1' }, alt: 'Alt 1' },
      { id: 2, photographer: 'Photographer 2', src: { small: 'url2' }, alt: 'Alt 2' },
    ],
  };

  beforeEach(() => {
    localStorageMock.clear();
    mockPush.mockClear();
    jest.spyOn(global, 'fetch').mockClear();
  });

  // Test Case 1: Redirection if Not Logged In
  test('redirects to /signin if not logged in', () => {
    localStorageMock.getItem.mockReturnValueOnce(null); // Not logged in
    render(<PhotosPage />);
    expect(mockPush).toHaveBeenCalledWith('/signin');
  });

  // Test Case 2: Renders Photos and Logout button when Logged In (and API call succeeds)
  test('renders photos and logout button when logged in and API call succeeds', async () => {
    localStorageMock.getItem.mockReturnValue('true'); // Logged in
    jest.spyOn(global, 'fetch').mockImplementationOnce(
      jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(MOCK_PHOTOS_DATA),
        }),
      ) as jest.Mock
    );

    render(<PhotosPage />);

    expect(screen.getByText(/loading photos.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /all photos/i })).toBeInTheDocument();
      expect(screen.getByText('Photographer 1')).toBeInTheDocument();
      expect(screen.getByText('Photographer 2')).toBeInTheDocument();
    });
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.pexels.com/v1/search?query=nature&per_page=10',
      {
        headers: {
          Authorization: 'Mz0iC21IFLz9HuN8ypIbJ54l8OuGnpW2IsVoQrYBEyagQXt1YeBEA7H0',
        },
      },
    );
  });

  // Test Case 3: Handles API Fetch Error
  test('displays error message if API call fails', async () => {
    localStorageMock.getItem.mockReturnValue('true'); // Logged in
    jest.spyOn(global, 'fetch').mockImplementationOnce(
      jest.fn(() =>
        Promise.resolve({
          ok: false,
          status: 500,
          statusText: 'Internal Server Error',
        }),
      ) as jest.Mock
    );

    render(<PhotosPage />);

    expect(screen.getByText(/loading photos.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/error: http error! status: 500/i)).toBeInTheDocument();
    });
    expect(screen.queryByText('Photographer 1')).not.toBeInTheDocument();
  });



  // Test Case 5: Like/Unlike Functionality
  test('toggles like status of a photo', async () => {
    localStorageMock.getItem.mockReturnValue('true'); // Logged in
    jest.spyOn(global, 'fetch').mockImplementationOnce(
      jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(MOCK_PHOTOS_DATA),
        }),
      ) as jest.Mock
    );

    render(<PhotosPage />);
    await waitFor(() => expect(screen.getByText('Photographer 1')).toBeInTheDocument()); // Wait for content to render

    const likeButton1 = screen.getByTestId('like-button-1');
    const likeButton2 = screen.getByTestId('like-button-2');

    // Initially not liked
    expect(likeButton1).toHaveTextContent('☆');
    expect(likeButton2).toHaveTextContent('☆');

    // Like photo 1
    fireEvent.click(likeButton1);
    expect(likeButton1).toHaveTextContent('★');
    expect(likeButton2).toHaveTextContent('☆'); // Photo 2 should remain unliked

    // Like photo 2
    fireEvent.click(likeButton2);
    expect(likeButton1).toHaveTextContent('★');
    expect(likeButton2).toHaveTextContent('★'); // Photo 2 should now be liked

    // Unlike photo 1
    fireEvent.click(likeButton1);
    expect(likeButton1).toHaveTextContent('☆');
    expect(likeButton2).toHaveTextContent('★'); // Photo 2 should remain liked
  });
});