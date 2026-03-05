"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Target, Lightbulb, ShieldCheck, Leaf, History, Users } from "lucide-react";

export default function AboutPage() {
  const pioneers = [
    "Alh. Ibrahim Abbagubio", "Sarki Abdullahi Ibrahim", "Alh. Suleiman Musa", 
    "Prince Peter Okedare Bakare", "Alh. Muhammed Hakim Jiga", 
    "Prince Ahmed Ademola Balogun", "Dr. Hubibert Kleebeg Lindensh"
  ];

  return (
    <main className="min-h-screen bg-white selection:bg-emerald-200 selection:text-emerald-900 flex flex-col">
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
            History of <span className="text-emerald-400">OAFN</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto"
          >
            Established in 2007, the Organic Agriculture Foundation of Nigeria is the national unifying platform for safe, healthy, and economically viable food systems.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="grow py-20 px-4 max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">The Agricultural Context</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Nigeria’s agricultural sector is at a critical crossroads. While agriculture remains the backbone of rural livelihoods, the sector faces escalating challenges including soil degradation, climate change impacts, declining productivity, food safety concerns, youth unemployment, farmer–herder conflicts, and increasing dependence on synthetic agrochemicals.
            </p>
            <p className="text-slate-600 leading-relaxed">
              It is within this context that OAFN was established to provide a unified national coordinating platform.
            </p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100">
              <div className="flex items-center gap-4 mb-4">
                <Target className="w-8 h-8 text-emerald-600" />
                <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
              </div>
              <p className="text-slate-700">To promote and advance organic agriculture and agroecology in Nigeria through healthy ecosystems, empowered farmers, resilient livelihoods, and trusted food systems.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <div className="flex items-center gap-4 mb-4">
                <Lightbulb className="w-8 h-8 text-emerald-600" />
                <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
              </div>
              <p className="text-slate-700">To coordinate, promote, and strengthen organic agriculture and agroecology in Nigeria by empowering farmers, implementing inclusive PGS certification, and facilitating market development.</p>
            </div>
          </motion.div>
        </div>

        <hr className="border-slate-100 mb-20" />

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <History className="w-8 h-8 text-emerald-500" /> Our History
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              OAFN was created in 2007 and formally registered in September 2010. The Foundation was established in response to growing national challenges including food insecurity, environmental degradation, and fragmented organic initiatives.
            </p>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600" /> Pioneered By:
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-600">
                {pioneers.map((pioneer, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {pioneer}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-emerald-500" /> Core Values
            </h2>
            <ul className="space-y-4">
              {[
                "Production of safe food and food security",
                "Participatory and farmer-centered development",
                "Commitment to Participatory Guarantee Systems (PGS)",
                "Sustainability and environmental stewardship",
                "Inclusiveness and equity (youth, women, pastoralists)"
              ].map((value, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-100 p-1 rounded-full text-emerald-600">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <span className="text-slate-700 font-medium">{value}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}