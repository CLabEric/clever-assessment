'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check login status and redirect accordingly
    if (typeof window !== 'undefined') {
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      if (isLoggedIn === 'true') {
        router.push('/photos');
      } else {
        router.push('/signin');
      }
    }
  }, [router]);

  // Optionally, render a loading spinner or nothing while redirecting
  return null;
}

