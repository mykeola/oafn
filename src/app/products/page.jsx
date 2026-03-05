"use client";
import React, { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Search, MapPin, ArrowRight, Wheat, Package, Droplets, ShoppingBag, Loader2, Sprout } from "lucide-react";
import Link from "next/link";
import api from '@/lib/axios';

// Helper icon for general agriculture
function SproutIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" /><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </svg>
  );
}

export default function ProductsDirectory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Crops", "Inputs", "Processed", "Livestock"];

  // Fetch real data from your backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/api/v1/products');
        
        // Defensive extraction for standard or paginated responses
        const responseData = response.data?.data;
        const validArray = Array.isArray(responseData) 
          ? responseData 
          : (Array.isArray(responseData?.data) ? responseData.data : []);

        setProducts(validArray);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Safe filtering logic
  const safeProducts = Array.isArray(products) ? products : [];
  const filteredProducts = safeProducts.filter(product => {
    const producerName = product.directory_profile?.farm_name || '';
    
    const matchesSearch = (product.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                          producerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === "All" || (product.category === activeCategory);
    
    return matchesSearch && matchesCategory;
  });

  // Dynamic Icon & Color Assignment based on category
  const getCategoryStyles = (category) => {
    switch (category?.toLowerCase()) {
      case 'crops': return { icon: Wheat, color: "from-amber-400 to-orange-500" };
      case 'inputs': return { icon: Droplets, color: "from-emerald-400 to-teal-500" };
      case 'processed': return { icon: Package, color: "from-amber-700 to-yellow-600" };
      case 'livestock': return { icon: SproutIcon, color: "from-red-400 to-rose-600" };
      default: return { icon: ShoppingBag, color: "from-slate-400 to-slate-600" };
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 pt-24 flex flex-col">
      <Navbar />

      {/* Header Section */}
      <section className="bg-emerald-950 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            Verified Organic <span className="text-emerald-400">Products</span>
          </h1>
          <p className="text-lg text-emerald-100/80 leading-relaxed max-w-2xl mx-auto mb-10">
            Browse safe, healthy, and environmentally sustainable agricultural products directly from OAFN-certified members. Every product is 100% traceable.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            <input 
              type="text" 
              placeholder="Search products or producers..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl border-none bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 shadow-xl text-lg transition-all"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === category 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" 
                  : "bg-emerald-900/50 text-emerald-100 hover:bg-emerald-800 border border-emerald-800/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="grow py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            {loading ? "Loading Products..." : `Showing ${filteredProducts.length} Products`}
          </h2>
        </div>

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
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProducts.map((product) => {
              const styles = getCategoryStyles(product.category);
              const IconComponent = styles.icon;

              return (
                <motion.div 
                  key={product.id}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                  className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group flex flex-col"
                >
                  {/* Product Image Placeholder with Dynamic Gradient */}
                  <div className={`h-48 w-full bg-linear-to-br ${styles.color} relative flex items-center justify-center`}>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                    <IconComponent className="w-16 h-16 text-white/80 mix-blend-overlay group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                      {product.category || 'Uncategorized'}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col grow">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{product.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">by {product.directory_profile?.farm_name || 'Unknown Producer'}</p>
                    
                    <div className="flex items-center gap-1.5 text-emerald-600 font-medium text-sm mt-auto mb-6">
                      <MapPin className="w-4 h-4" /> {product.directory_profile?.state || 'Unknown'} State, Nigeria
                    </div>

                    {/* Routing to the single product page using ID or Slug */}
                    <Link 
                      href={`/products/details?id=${product.slug || product.id}`} 
                      className="w-full bg-slate-50 text-slate-900 font-semibold px-4 py-3.5 rounded-xl border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors flex items-center justify-center gap-2 group/btn"
                    >
                      View Traceability 
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
            <p className="text-slate-500">Try adjusting your search or selecting a different category.</p>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}