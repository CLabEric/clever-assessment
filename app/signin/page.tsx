'use client';

import { useRouter } from 'next/navigation';
import Image from "next/image";

import { useEffect, useState } from 'react';


export default function SignInPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Check if already logged in
    if (typeof window !== 'undefined' && localStorage.getItem('isLoggedIn') === 'true') {
      router.push('/photos');
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Spoof authentication: set isLoggedIn to true regardless of credentials
    if (typeof window !== 'undefined') {
      localStorage.setItem('isLoggedIn', 'true');
    }
    router.push('/photos');
  };

  return (
    <main className="m-auto max-w-[319px] mt-9 sm:mt-[218px]">
      <div className="flex justify-center">
        <Image src="/logo.svg" alt="Logo" width={75} height={75} />
      </div>
      <h2 className="font-['Helvetica'] font-bold text-xl leading-none text-center mt-6">Sign in to your account</h2>
      <form className="mt-10" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username-input" className="font-['Helvetica'] font-bold text-sm leading-none">Username</label>
            <input
              id="username-input" 
              type="text" 
              className="h-[44px] font-normal text-base leading-[1] font-['Helvetica'] border rounded-md px-3 py-2 w-full mt-1"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="mt-[23px] flex justify-between items-center">
                        <label htmlFor="password-input" className="font-['Helvetica'] font-bold text-sm leading-none">Password</label>
                        <a
                          href="#"
                          className="text-sm text-[#0075eb] font-['Helvetica'] font-bold leading-none"
                        >Forgot password?</a>
                      </div>
                        <input
                          id="password-input"              type="password" 
              className="h-[44px] font-normal text-base leading-[1] font-['Helvetica'] border rounded-md px-3 py-2 w-full mt-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          <button type="submit" className="bg-[#0075eb] h-[44px] rounded-lg w-full text-white font-bold mt-6">Sign In</button>
      </form>
    </main>
  );
}
