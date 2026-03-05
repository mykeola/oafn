"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { BookOpen, Award, Scale, Users, TestTube, Sprout } from "lucide-react";

export default function ProgramsPage() {
  const programs = [
    { 
      icon: BookOpen, 
      title: "Education & Training", 
      desc: "OAFN runs farmer field schools, national training programs, and specialized workshops for practitioners." 
    },
    { 
      icon: Award, 
      title: "Standards & Certification", 
      desc: "We support the development of national standards and implement Participatory Guarantee Systems (PGS) to ensure quality assurance." 
    },
    { 
      icon: Scale, 
      title: "Policy & Advocacy", 
      desc: "OAFN serves as a bridge between farmers and government institutions, advocating for organic-friendly regulations." 
    },
    { 
      icon: Users, 
      title: "Community Outreach", 
      desc: "We strengthen farmer cooperatives and promote grassroots awareness of organic agriculture." 
    },
    { 
      icon: TestTube, 
      title: "Research & Innovation", 
      desc: "OAFN facilitates adaptive research and promotes the development and use of local bio-inputs like compost." 
    },
    { 
      icon: Sprout, 
      title: "Seed Sovereignty", 
      desc: "We promote the preservation of indigenous seed varieties and farmer-managed seed systems." 
    }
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
            Our <span className="text-emerald-400">Programs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto"
          >
            Nationwide initiatives driving healthy ecosystems, empowered farmers, and trusted food systems through education, certification, and advocacy.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="grow py-20 px-4 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Our Core Areas of Work</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, idx) => {
            const Icon = prog.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl transition-shadow group"
              >
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{prog.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{prog.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-24 bg-emerald-950 rounded-3xl p-10 md:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-50 -mr-32 -mt-32"></div>
          <h2 className="text-3xl font-bold mb-8 relative z-10">Flagship Initiatives</h2>
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            <div className="p-6 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
              <h4 className="font-bold text-lg mb-2">PGS Nationwide</h4>
              <p className="text-emerald-100/80 text-sm">Implementation of Participatory Guarantee Systems.</p>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
              <h4 className="font-bold text-lg mb-2">Demonstration Farms</h4>
              <p className="text-emerald-100/80 text-sm">Establishment and expansion of organic farms.</p>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur rounded-2xl border border-white/20">
              <h4 className="font-bold text-lg mb-2">Farmer Field Schools</h4>
              <p className="text-emerald-100/80 text-sm">Strengthening of training and PGS groups.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}