"use client";
import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';
import api from '@/lib/axios';
import { Loader2, MapPin, ShieldCheck, Mail, Phone, Sprout, Wheat, Droplets, Package, ShoppingBag, AlertCircle, Lock } from 'lucide-react';

// Helper icon for livestock/general agriculture
function SproutIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" /><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </svg>
  );
}

// 1. We moved all your logic into this sub-component
function ProfileContent() {
  const searchParams = useSearchParams();
  const identifier = searchParams.get('id'); // Grabs ?id=... from the URL
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!identifier) return; // Prevent fetching if identifier is null
    
    const fetchProfile = async () => {
      try {
        const response = await api.get(`/api/v1/directory/${identifier}`);
        setProfile(response.data.data);
      } catch (err) {
        console.error("Failed to fetch profile", err);
        setError("Profile not found or you don't have permission to view it.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [identifier]);

  const getCategoryStyles = (category) => {
    switch (category?.toLowerCase()) {
      case 'crops': return { icon: Wheat, color: "from-amber-400 to-orange-500" };
      case 'inputs': return { icon: Droplets, color: "from-emerald-400 to-teal-500" };
      case 'processed': return { icon: Package, color: "from-amber-700 to-yellow-600" };
      case 'livestock': return { icon: SproutIcon, color: "from-red-400 to-rose-600" };
      default: return { icon: ShoppingBag, color: "from-slate-400 to-slate-600" };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col bg-slate-50">
        <AlertCircle className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700">{error || "Profile not found"}</h2>
        <Link href="/directory" className="mt-6 text-emerald-600 hover:underline font-medium">
          &larr; Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pt-24 flex flex-col">
      <Navbar />

      <section className="grow py-12 px-4 max-w-5xl mx-auto w-full">
        <Link href="/directory" className="inline-block mb-8 text-slate-500 hover:text-emerald-600 font-medium transition-colors">
          &larr; Back to Directory
        </Link>

        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-bl-full z-0 opacity-50"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
            <div className="w-24 h-24 rounded-3xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <Sprout className="w-12 h-12" />
            </div>

            <div className="grow">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
                  {profile.category}
                </span>
                {profile.certification_status === 'pgs_certified' && (
                  <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-linear-to-r from-emerald-500 to-green-600 px-3 py-1.5 rounded-lg shadow-sm">
                    <ShieldCheck className="w-4 h-4" /> PGS Certified
                  </span>
                )}
              </div>

              <h1 className="text-4xl font-black text-slate-900 mb-2">{profile.farm_name}</h1>
              
              <div className="flex items-center gap-2 text-slate-500 font-medium mb-6">
                <MapPin className="w-5 h-5 text-emerald-500" /> {profile.state} State, Nigeria
              </div>

              <p className="text-slate-600 leading-relaxed max-w-3xl text-lg">
                {profile.bio || "This member has not provided a public biography yet."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Contact Information Sidebar */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-4">Contact Details</h3>
              
              {!profile.contact_email ? (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                  <Lock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500 font-medium">Contact details are hidden.</p>
                  <p className="text-xs text-slate-400 mt-1">Please log in as a Market Actor to view.</p>
                  <Link href="/login" className="mt-3 block w-full py-2 bg-emerald-100 text-emerald-700 font-bold rounded-lg text-sm hover:bg-emerald-200 transition-colors">
                    Log in to view
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-600">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-emerald-600" />
                    </div>
                    <a href={`mailto:${profile.contact_email}`} className="font-medium hover:text-emerald-600 break-all">
                      {profile.contact_email}
                    </a>
                  </div>
                  
                  {profile.contact_phone && (
                    <div className="flex items-center gap-3 text-slate-600">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-emerald-600" />
                      </div>
                      <a href={`tel:${profile.contact_phone}`} className="font-medium hover:text-emerald-600">
                        {profile.contact_phone}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Products Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-emerald-600" /> 
              Traceable Products
            </h3>

            {profile.products && profile.products.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {profile.products.map(product => {
                  const styles = getCategoryStyles(product.category);
                  const IconComponent = styles.icon;

                  return (
                    <Link key={product.id} href={`/products/details?id=${product.slug || product.id}`}>
                      <div className="bg-white rounded-2xl border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col h-full">
                        
                        {/* Dynamic Image Area */}
                        <div className={`h-36 w-full bg-linear-to-br ${styles.color} relative flex items-center justify-center`}>
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                          <IconComponent className="w-12 h-12 text-white/80 mix-blend-overlay group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-sm">
                            {product.category || 'Uncategorized'}
                          </div>
                        </div>

                        {/* Product Details Area */}
                        <div className="p-5 flex flex-col grow">
                          <h4 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2">
                            {product.name}
                          </h4>
                          <span className="text-sm font-medium text-emerald-600 mt-auto flex items-center gap-1.5">
                            View Traceability &rarr;
                          </span>
                        </div>

                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm text-center">
                <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 font-medium">No products listed by this member yet.</p>
              </div>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

// 2. The main export now simply wraps the component in Suspense!
export default function IndividualDirectoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="w-10 h-10 animate-spin text-emerald-500" /></div>}>
      <ProfileContent />
    </Suspense>
  );
}