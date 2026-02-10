import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PhotoCard from '../components/PhotoCard';

// Mock next/image
jest.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  __esModule: true,
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />;
  },
}));

describe('PhotoCard', () => {
  const mockPhoto = {
    id: 123,
    photographer: 'Test Photographer',
    photographer_url: 'https://example.com/portfolio',
    avg_color: '#000000',
    src: {
      tiny: 'https://example.com/tiny.jpg',
      small: 'https://example.com/small.jpg',
    },
    alt: 'Test Alt Text',
  };

  const mockOnToggleLike = jest.fn();

  beforeEach(() => {
    mockOnToggleLike.mockClear();
  });

  // Test Case 1: Initial Render with isLiked = true
  test('renders correctly when photo is liked', () => {
    render(<PhotoCard photo={mockPhoto} isLiked={true} onToggleLike={mockOnToggleLike} />);

    // Check for filled star and color
    const starIcon = screen.getByText('★');
    expect(starIcon).toBeInTheDocument();
    expect(starIcon).toHaveStyle('color: #ffd600');

    // Check photo details
    expect(screen.getByText(mockPhoto.photographer)).toBeInTheDocument();
    expect(screen.getByText(mockPhoto.alt)).toBeInTheDocument();
    expect(screen.getByText(mockPhoto.avg_color)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /portfolio/i })).toHaveAttribute(
      'href',
      mockPhoto.photographer_url,
    );

    // Check image props
    const image = screen.getByAltText(mockPhoto.alt);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', mockPhoto.src.small);
    expect(image).toHaveAttribute('width', '75');
    expect(image).toHaveAttribute('height', '75');
  });

  // Test Case 2: Initial Render with isLiked = false
  test('renders correctly when photo is not liked', () => {
    render(<PhotoCard photo={mockPhoto} isLiked={false} onToggleLike={mockOnToggleLike} />);

    // Check for hollow star and color
    const starIcon = screen.getByText('☆');
    expect(starIcon).toBeInTheDocument();
    expect(starIcon).toHaveStyle('color: #9ca3af');
  });

  // Test Case 3: onToggleLike Callback
  test('calls onToggleLike with correct id when star is clicked', () => {
    render(<PhotoCard photo={mockPhoto} isLiked={false} onToggleLike={mockOnToggleLike} />);

    fireEvent.click(screen.getByText('☆')); // Click the star icon

    expect(mockOnToggleLike).toHaveBeenCalledTimes(1);
    expect(mockOnToggleLike).toHaveBeenCalledWith(mockPhoto.id);
  });
});