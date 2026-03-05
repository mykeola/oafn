"use client";
import React, { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, Leaf } from 'lucide-react';
import api from '@/lib/axios';

function CallbackLogic() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    const finalizeAuthentication = async () => {
      // If there's no token in the URL, something went wrong. Send them back to login.
      if (!token) {
        router.push('/login?error=Authentication failed. No token received.');
        return;
      }

      try {
        // Step 1: Immediately save the token to localStorage. 
        // Our global axios interceptor (lib/axios.js) will automatically pick this up for the next request.
        localStorage.setItem('oafn_token', token);

        // Step 2: Fetch the user's details from the backend using the new token
        const userResponse = await api.get('/api/v1/auth/user');
        
        // Step 3: Save the user data so the dashboard knows who just logged in
        localStorage.setItem('oafn_user', JSON.stringify(userResponse.data));

        // Step 4: Redirect to the unified dashboard
        router.push('/dashboard');
        
      } catch (error) {
        console.error('Failed to complete Google authentication:', error);
        // Clean up any partial data if the user fetch fails
        localStorage.removeItem('oafn_token');
        router.push('/login?error=Failed to retrieve user profile.');
      }
    };

    finalizeAuthentication();
  }, [token, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 selection:bg-emerald-200">
      <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center mb-6 animate-pulse shadow-inner">
        <Leaf className="w-10 h-10 text-emerald-600" />
      </div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Authenticating...</h2>
      <p className="text-slate-500 flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-emerald-500" /> 
        Setting up your OAFN workspace
      </p>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    // Suspense is required by Next.js when using useSearchParams in a client component
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-500" />
      </div>
    }>
      <CallbackLogic />
    </Suspense>
  );
}