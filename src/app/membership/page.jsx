"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Building2, UserCircle } from "lucide-react";
import Link from "next/link";

export default function MembershipPage() {
  const members = [
    "Organic crop and livestock producers", 
    "Agro-processing businesses", 
    "Agricultural market participants", 
    "Academic and field researchers", 
    "Civil society groups", 
    "Private sector businesses"
  ];

  const benefits = [
    "PGS quality assurance access",
    "Expert technical advisory support",
    "Valuable market connections",
    "National policy advocacy"
  ];

  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 flex flex-col">
      <Navbar />

      {/* New Unified Hero Section */}
      <section className="relative pt-36 pb-20 px-4 bg-emerald-950 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            Join <span className="text-emerald-400">OAFN</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto"
          >
            Become part of the movement committed to producing safe, healthy, environmentally sustainable, and economically viable food.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="grow py-20 px-4 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left Column: Who Can Join */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <UserCircle className="w-8 h-8 text-emerald-600" /> Who Can Join
            </h2>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <ul className="grid sm:grid-cols-2 gap-4">
                {members.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 mb-8 mt-16 flex items-center gap-3">
              <Building2 className="w-8 h-8 text-emerald-600" /> Membership Benefits
            </h2>
            <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
              <ul className="space-y-4">
                {benefits.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-emerald-900 font-medium text-lg">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            className="bg-emerald-950 p-10 md:p-14 rounded-3xl text-white flex flex-col justify-center text-center relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-50 -mr-32 -mt-32"></div>
            
            <h3 className="text-4xl font-black mb-6 relative z-10">Ready to Partner With Us?</h3>
            <p className="text-emerald-100/80 mb-10 text-lg relative z-10">
              Participation is facilitated through state development centers and local government branches nationwide.
            </p>
            
            <Link 
              href="/register" 
              className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white font-bold text-lg px-8 py-5 rounded-2xl hover:opacity-90 transition-opacity shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 relative z-10"
            >
              Start Application <ArrowRight className="w-5 h-5" />
            </Link>

            <p className="text-emerald-400/60 text-sm mt-8 relative z-10">
              Registration No. CAC/IT/NO 40722
            </p>
          </motion.div>

        </div>
      </section>

      <Footer />
    </main>
  );
}