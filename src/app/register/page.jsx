"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Leaf, ArrowRight, Loader2, User, Sprout, MapPin, Store } from 'lucide-react';
import api from '@/lib/axios';
import Image from 'next/image';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Combined state for Auth and Profile data
  const [formData, setFormData] = useState({
    // Account details
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'farmer', // Default role
    // Directory details
    farm_name: '',
    state: '',
    bio: '',
    contact_email: '',
    contact_phone: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // STEP 1: Create the User Account
      const authResponse = await api.post('/api/v1/auth/register', formData);
      
      const token = authResponse.data.data.token;
      const user = authResponse.data.data.user;
      
      // Save credentials immediately so the next API call works
      localStorage.setItem('oafn_token', token);
      localStorage.setItem('oafn_user', JSON.stringify(user));


      // Redirect to dashboard
      router.push('/dashboard');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check your inputs.');
      // Clean up local storage if it failed mid-way
      localStorage.removeItem('oafn_token');
      localStorage.removeItem('oafn_user');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google/redirect`;
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 selection:bg-emerald-200">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-500/30 mb-6">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 shadow-inner shrink-0 overflow-hidden">
                      <Image 
                        src="/oafn-logo.png" 
                        alt="OAFN Logo"
                        width={40}
                        height={40}
                        className="object-contain w-full h-full"
                        priority
                      />
                    </div>
        </Link>
          <h2 className="text-3xl font-black text-slate-900">Join the OAFN Network</h2>
          <p className="mt-2 text-slate-600">
            Already have an account? <Link href="/login" className="font-bold text-emerald-600 hover:text-emerald-500">Sign in here</Link>
          </p>
        </div>

        <div className="bg-white py-10 px-8 shadow-xl shadow-slate-200/50 rounded-3xl border border-slate-100">
          
          <button 
            onClick={handleGoogleRegister}
            className="w-full flex items-center justify-center gap-3 px-4 py-3.5 border border-slate-200 rounded-xl shadow-sm bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors mb-8"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Sign up with Google
          </button>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-slate-500">Or register with email</span></div>
          </div>

          <form onSubmit={handleRegister} className="space-y-8">
            {error && <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm font-medium border border-red-100">{error}</div>}
            
            {/* --- SECTION 1: ACCOUNT DETAILS --- */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-emerald-500" /> Account Credentials
              </h3>
              
              <div className="grid md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Login Email</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                  <input type="password" name="password" required value={formData.password} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm Password</label>
                  <input type="password" name="password_confirmation" required value={formData.password_confirmation} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">I am joining OAFN as a:</label>
                <select name="role" value={formData.role} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer text-slate-700">
                  <option value="farmer">Organic Farmer</option>
                  <option value="processor">Agro-Processor</option>
                  <option value="cooperative">Cooperative Hub</option>
                  <option value="guest">Market Actor / Buyer</option>
                </select>
              </div>
            </div>

            {/* --- SECTION 2: DIRECTORY PROFILE (Hidden for Guests/Buyers) --- */}
            {formData.role !== 'guest' && (
              <div className="pt-6 border-t border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <Store className="w-5 h-5 text-emerald-500" /> Public Directory Profile
                </h3>
                
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Organization / Farm Name</label>
                    <input type="text" name="farm_name" required value={formData.farm_name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" placeholder="e.g. Abba Farms" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">State Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input type="text" name="state" required value={formData.state} onChange={handleChange} className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" placeholder="e.g. Kano, Oyo" />
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Public Biography</label>
                  <textarea name="bio" rows="3" value={formData.bio} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none" placeholder="Briefly describe your agricultural practices..." />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Business Email (Protected)</label>
                    <input type="email" name="contact_email" value={formData.contact_email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Business Phone (Protected)</label>
                    <input type="text" name="contact_phone" value={formData.contact_phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Contact details are securely hidden and only visible to registered buyers.
                </p>
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-emerald-500/25 text-base font-bold text-white bg-linear-to-r from-emerald-600 to-green-500 hover:opacity-90 transition-opacity disabled:opacity-50">
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Create Account <ArrowRight className="ml-2 w-5 h-5" /></>}
            </button>
          </form>

        </div>
      </div>
    </main>
  );
}