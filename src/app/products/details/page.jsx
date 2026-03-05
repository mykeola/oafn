"use client";
import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import api from '@/lib/axios';
import { Loader2, MapPin, ShieldCheck, Download, AlertCircle } from 'lucide-react';

function ProductContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id'); // Grabs ?id=... from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        // We use the 'id' from the query param to hit the API
        const response = await api.get(`/api/v1/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col bg-slate-50">
        <AlertCircle className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700">Product not found</h2>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pt-24 flex flex-col">
      <Navbar />

      <section className="grow py-12 px-4 max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Product Information */}
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4" /> Verified {product.category}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-2 text-slate-500 mb-8 border-b border-slate-200 pb-8">
              <span className="font-semibold text-slate-700">Produced by:</span> {product.directory_profile?.farm_name}
              <span className="mx-2">•</span>
              <MapPin className="w-4 h-4 text-emerald-500" /> {product.directory_profile?.state} State
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-3">Product Traceability</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              {product.description || "This product has been cultivated and processed following strict agroecological guidelines. It contains no synthetic pesticides or harmful chemical fertilizers."}
            </p>
          </div>

          {/* Right Side: The Magic QR SVG Render */}
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl flex flex-col items-center text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Origin Verification</h3>
            <p className="text-slate-500 text-sm mb-8">Scan this code to verify authenticity and view the full agricultural timeline.</p>
            
            {product.qr_image_svg ? (
              <div 
                className="w-64 h-64 bg-slate-50 rounded-2xl p-4 border border-slate-100 shadow-inner flex items-center justify-center overflow-hidden [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: product.qr_image_svg }} 
              />
            ) : (
              <div className="w-64 h-64 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                Generating Code...
              </div>
            )}

            <button className="mt-8 w-full bg-slate-900 text-white font-bold px-6 py-4 rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
              <Download className="w-5 h-5" /> Download SVG Package
            </button>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

// Main component with Suspense wrapper for Static Export compatibility
export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-emerald-500" /></div>}>
      <ProductContent />
    </Suspense>
  );
}