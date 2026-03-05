"use client";
import React, { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ClipboardCheck, Leaf, Users, ShieldCheck, CheckCircle2, Star, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import api from '@/lib/axios';

export default function PgsPage() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await api.get('/api/v1/certification/public-profiles');
        if (res.data?.status === 'success') {
          // Sort by highest average score
          const sorted = res.data.data.sort((a, b) => b.average_score - a.average_score);
          setFarmers(sorted);
        }
      } catch (err) {
        console.error('Failed to fetch public profiles', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 pt-24 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-emerald-950 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-800 rounded-full px-4 py-1.5 mb-6 text-emerald-300 text-sm font-bold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" /> Trusted Certification
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            Participatory Guarantee <span className="text-emerald-400">System</span> (PGS)
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
            A locally focused quality assurance system that certifies producers based on active participation and a foundation of trust, social networks, and knowledge exchange.
          </motion.p>
        </div>
      </section>

      {/* PGS Rules / Principles */}
      <section className="py-20 px-4 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Core Principles of PGS</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Our certification model is built around six fundamental pillars that ensure organic integrity without the high costs of third-party certification.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Shared Vision", icon: <Users className="w-6 h-6 text-emerald-500" />, desc: "A collective commitment to organic agriculture principles." },
            { title: "Participatory", icon: <ClipboardCheck className="w-6 h-6 text-emerald-500" />, desc: "Peers, consumers, and stakeholders share certification responsibilities." },
            { title: "Transparency", icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />, desc: "Open access to information limits abuse and builds trust." },
            { title: "Trust", icon: <CheckCircle2 className="w-6 h-6 text-emerald-500" />, desc: "The foundational mechanism binding the entire review process." },
            { title: "Learning Process", icon: <Leaf className="w-6 h-6 text-emerald-500" />, desc: "Continuous improvement and shared agroecological knowledge." },
            { title: "Horizontality", icon: <Users className="w-6 h-6 text-emerald-500" />, desc: "Equal sharing of power and responsibilities among members." },
          ].map((rule, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                {rule.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{rule.title}</h3>
              <p className="text-slate-600 leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Public Review Board */}
      <section className="py-20 px-4 bg-slate-100/50 border-t border-slate-200 grow">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">PGS Review Board</h2>
              <p className="text-slate-600">Explore certified organic farmers rated purely by cumulative peer-reviews across all their products.</p>
            </div>
            <div className="bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm inline-flex items-center gap-2 text-sm font-bold text-slate-700 w-max">
              <Star className="w-4 h-4 text-emerald-500 fill-emerald-500" /> Transparent Scores
            </div>
          </div>

          {loading ? (
            <div className="py-20 flex justify-center"><Loader2 className="w-10 h-10 animate-spin text-emerald-500" /></div>
          ) : farmers.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center border border-slate-200 shadow-sm">
              <ShieldCheck className="w-16 h-16 text-slate-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-700">No Certified Farmers Yet</h3>
              <p className="text-slate-500">Peer reviews are currently in progress.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {farmers.map((farmer, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:border-emerald-300 hover:shadow-xl transition-all group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center shrink-0 border border-slate-200">
                      <Leaf className="w-8 h-8 text-emerald-600 opacity-50" />
                    </div>
                    {/* Score Badge */}
                    <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100">
                      <Star className="w-4 h-4 text-emerald-500 fill-emerald-500" />
                      <span className="font-bold text-sm tracking-wide">{farmer.average_score}%</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1 truncate">{farmer.farm_name}</h3>
                  <p className="text-slate-500 text-sm mb-6 flex items-center gap-1.5">
                    {farmer.state} &bull; {farmer.category}
                  </p>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Total Reviews</p>
                      <p className="text-lg font-black text-slate-800">{farmer.total_reviews}</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        Certified
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}