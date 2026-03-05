"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Search, MapPin, CheckCircle, Clock, Loader2 } from "lucide-react";
import api from '@/lib/axios';

export default function DirectoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch real data from your Modular Monolith backend
  useEffect(() => {
    const fetchDirectory = async () => {
      try {
        const response = await api.get('/api/v1/directory');
        
        // SAFE EXTRACTION: Handle both standard arrays and Laravel paginated objects
        const responseData = response.data?.data;
        const validArray = Array.isArray(responseData) 
          ? responseData 
          : (Array.isArray(responseData?.data) ? responseData.data : []);

        setProfiles(validArray);
      } catch (error) {
        console.error("Failed to fetch directory data:", error);
        setProfiles([]); // Ensure it resets to an empty array on failure
      } finally {
        setLoading(false);
      }
    };

    fetchDirectory();
  }, []);

  // SAFE FILTERING: Guarantee profiles is an array before calling .filter()
  const safeProfiles = Array.isArray(profiles) ? profiles : [];
  const filteredProfiles = safeProfiles.filter(profile => 
    (profile?.farm_name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (profile?.state?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (profile?.category?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 pt-24 flex flex-col">
      <Navbar />

      {/* Header Section */}
      <section className="bg-emerald-950 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            National Organic <span className="text-emerald-400">Directory</span>
          </h1>
          <p className="text-lg text-emerald-100/80 leading-relaxed max-w-2xl mx-auto mb-10">
            Discover and connect with verified organic farmers, agroecology practitioners, processors, and cooperatives across Nigeria.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            <input 
              type="text" 
              placeholder="Search by name, state, or role..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl border-none bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 shadow-xl text-lg transition-all"
            />
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="grow py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-slate-900">
            {loading ? "Loading Members..." : `Showing ${filteredProfiles.length} Verified Members`}
          </h2>
          
          {/* Filter Dropdowns (Can be wired up later) */}
          <div className="hidden md:flex gap-4">
            <select className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-sm">
              <option>All States</option>
              <option>Kano</option>
              <option>Lagos</option>
              <option>Oyo</option>
            </select>
            <select className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-sm">
              <option>All Value Chains</option>
              <option>Organic Farmer</option>
              <option>Processor</option>
              <option>Market Actor</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-emerald-500" />
          </div>
        ) : (
          <motion.div 
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProfiles.map((profile) => (
              <motion.div 
                key={profile.id}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              >
                {/* Wrap the card in a Link to view the individual profile */}
                <Link href={`/directory/profile?id=${profile.slug || profile.id}`} className="block h-full">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                        {profile.category}
                      </span>
                      
                      {profile.certification_status === "pgs_certified" ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full border border-green-200">
                          <CheckCircle className="w-3.5 h-3.5" /> Certified
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200">
                          <Clock className="w-3.5 h-3.5" /> {profile.certification_status === 'in_conversion' ? 'In-Conversion' : 'Pending'}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{profile.farm_name}</h3>
                    
                    <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-auto pt-4 border-t border-slate-100">
                      <MapPin className="w-4 h-4 text-emerald-500" /> {profile.state} State, Nigeria
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filteredProfiles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg text-slate-500">No members found matching your search.</p>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}