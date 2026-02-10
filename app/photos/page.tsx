'use client';

import { useRouter } from 'next/navigation';
import Image from "next/image";

import { useState, useEffect } from 'react';

import PhotoCard from '../../components/PhotoCard';

export default function PhotosPage() {
  const [photos, setPhotos] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedPhotoIds, setLikedPhotoIds] = useState<number[]>([]);

  const router = useRouter();

  // Check if logged in, if not, redirect to signin
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (localStorage.getItem('isLoggedIn') !== 'true') {
        router.push('/signin');
      } else {
        setIsAuthenticated(true);
      }
    }
  }, [router]);

  // fetch data
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchPhotos = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch('https://api.pexels.com/v1/search?query=nature&per_page=10', {
          headers: {
            Authorization: 'Mz0iC21IFLz9HuN8ypIbJ54l8OuGnpW2IsVoQrYBEyagQXt1YeBEA7H0'
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setPhotos(data.photos);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPhotos();
  }, [isAuthenticated]);

  const handleToggleLike = (id: number) => {
    setLikedPhotoIds(prevLikedIds =>
      prevLikedIds.includes(id)
        ? prevLikedIds.filter(photoId => photoId !== id)
        : [...prevLikedIds, id]
    );
  };

  // Crucial: Render null if not authenticated (before data fetching or UI renders)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="mx-[35px]">
      <div className="mx-auto mt-9 sm:mt-6 max-w-[500px]">
        <Image src="/logo.svg" alt="Logo" width={75} height={75} />
        <h1 className="text-xl font-bold leading-[1] mt-6 mb-10">All Photos</h1>
      </div>
      {isLoading && <p className="text-center">Loading photos...</p>}
      {error && <p className="text-center text-red-500">Error: {error}</p>}
      {!isLoading && !error && (
        <div className="grid grid-cols-1 gap-3">
          {photos.map((photo: any) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isLiked={likedPhotoIds.includes(photo.id)}
              onToggleLike={handleToggleLike}
            />
          ))}
        </div>
      )}
    </div>
  );
}
