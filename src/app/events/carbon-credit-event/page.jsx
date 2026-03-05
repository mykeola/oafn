"use client";
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Calendar, MapPin, Video, Clock, UserCircle, 
  Linkedin, Twitter, ArrowLeft, Share2, Globe 
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

function EventDetailsContent() {

  const EventDetailsCard = (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 w-full">
      <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Event Details</h3>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Date</p>
            <p className="font-bold text-slate-900 text-base md:text-lg leading-tight">
              March 28, 2026
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Time</p>
            <p className="font-bold text-slate-900 text-base md:text-lg">
              10:00 AM - 11:00 AM WAT
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Location</p>
            <p className="font-bold text-slate-900 text-sm md:text-base">Google Meet (Virtual)</p>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-3 pt-6 border-t border-slate-100">
        <a 
          href="https://meet.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-blue-600 text-white font-bold py-3.5 md:py-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 text-sm md:text-base"
        >
          <Video className="w-5 h-5" /> Join Virtual Meeting
        </a>
        
        <button className="w-full bg-slate-50 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200 flex items-center justify-center gap-2 text-sm md:text-base">
          <Calendar className="w-4 h-4" /> Add to Calendar
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="bg-white border-b border-slate-200 py-4 px-4 sticky top-16 md:top-20 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href='/events' className="flex items-center gap-2 text-sm md:text-base text-slate-500 hover:text-emerald-700 font-medium transition-colors">
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Back
          </Link>
          <button className="flex items-center gap-2 text-sm md:text-base text-slate-500 hover:text-emerald-700 font-medium transition-colors">
            <Share2 className="w-4 h-4 md:w-5 md:h-5" /> Share
          </button>
        </div>
      </div>

      <div className="grow py-8 md:py-12 px-4 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          
          <div className="lg:col-span-2 space-y-8 md:space-y-12">
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block px-3 py-1 md:py-1.5 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider mb-4 md:mb-6 bg-emerald-100 text-emerald-700">
                Upcoming Event
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight break-words">
                Carbon Credits as an Emerging Asset Class: Investment Opportunities in Nigeria.
              </h1>
              
              <div className="w-full h-64 sm:h-[500px] md:h-[800px] rounded-2xl md:rounded-3xl overflow-hidden mb-8 shadow-sm">
                <img src='/ty.png' alt='Carbon Market Growth' className="w-full h-full object-cover" />
              </div>

              <div className="block lg:hidden mb-8">
                {EventDetailsCard}
              </div>

              <div className="prose prose-slate prose-base md:prose-lg max-w-none text-slate-600">
                <section className="mb-10">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">1. Background & Rationale</h3>
                  <p className="leading-relaxed mb-4">
                    The global transition to a low-carbon economy has accelerated rapidly as corporations, governments, and financial institutions commit to net-zero targets under the framework of the UNFCCC and the Paris Agreement. As a result, carbon credits have evolved from a compliance mechanism into an emerging alternative asset class within the voluntary carbon market (VCM).
                  </p>
                  <p className="leading-relaxed mb-4">
                    Standards such as Verra and Gold Standard have established structured methodologies that allow private investors to participate in carbon asset development with measurable environmental and financial returns.
                  </p>
                  <p className="leading-relaxed">
                    Nigeria presents a compelling frontier market opportunity. With vast degraded lands, strong agroforestry potential, and increasing policy alignment toward climate finance, the nation is strategically positioned for high-integrity carbon projects. However, clarity is still needed on:
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
                    <li className="flex items-center gap-2"><span>•</span> How carbon credits are generated</li>
                    <li className="flex items-center gap-2"><span>•</span> How revenue flows work</li>
                    <li className="flex items-center gap-2"><span>•</span> The real risks involved</li>
                    <li className="flex items-center gap-2"><span>•</span> Realistic return expectations</li>
                  </ul>
                </section>

                <section className="mb-10">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">2. Webinar Objectives</h3>
                  <ul className="space-y-2">
                    <li>• Position carbon credits as an emerging asset class in Nigeria.</li>
                    <li>• Explain the development of agroforestry-based carbon projects.</li>
                    <li>• Present the financial mechanics behind revenue generation.</li>
                    <li>• Highlight Nigeria’s scalable project pipeline potential.</li>
                    <li>• Provide transparent discussion on risks and integrity safeguards.</li>
                    <li>• Present a real-world case example and financial models (ROI/IRR).</li>
                  </ul>
                </section>

                <section className="mb-10">
                   <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">3. Detailed Agenda</h3>
                   
                   <div className="space-y-6">
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h4 className="text-emerald-700 font-bold mb-2">Session 1: Developing Projects Through Agroforestry</h4>
                        <p className="text-sm">Covers land identification, community aggregation, MRV systems, and validation under Verra standards.</p>
                      </div>

                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h4 className="text-emerald-700 font-bold mb-2">Session 2: The Carbon Market Opportunity</h4>
                        <p className="text-sm">Exploring VCM growth, corporate net-zero demand, and premium pricing for nature-based credits.</p>
                      </div>

                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h4 className="text-emerald-700 font-bold mb-2">Session 3: How Carbon Projects Make Money</h4>
                        <p className="text-sm">Practical breakdown of issuance timelines, spot vs forward contracts, and revenue stacking benefits.</p>
                      </div>

                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <h4 className="text-emerald-700 font-bold mb-2">Session 4: Risk & ROI Deep Dive</h4>
                        <p className="text-sm">Addressing permanence, leakage, and price volatility alongside 5-10 year financial forecasts and investment pathways.</p>
                      </div>
                   </div>
                </section>

                <section>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">4. Expected Outcomes</h3>
                  <p>By the end of the webinar, participants will recognize Nigeria’s strategic advantage in climate finance and identify practical pathways to participate as carbon asset developers.</p>
                </section>
              </div>
            </motion.div>

            <div className="mt-12">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <UserCircle className="w-7 h-7 md:w-8 md:h-8 text-emerald-500" /> Featured Speakers
              </h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Speaker 1 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4 border-4 border-emerald-50 shadow-sm bg-slate-100 shrink-0">
                    <img src="/joe.jpg" alt="Joseph Ali" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Joseph Ali</h4>
                  <p className="text-emerald-600 font-semibold text-xs mb-3">Host</p>
                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    Founder & CEO of COFARMS GREENLAND Ltd. Leading climate-resilient interventions impacting 470,000+ farmers across Africa.
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#0A66C2] rounded-lg transition-colors"><Linkedin className="w-4 h-4" /></a>
                    <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-black rounded-lg transition-colors"><Twitter className="w-4 h-4" /></a>
                  </div>
                </div>

                {/* Speaker 2 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4 border-4 border-emerald-50 shadow-sm bg-slate-100 shrink-0">
                    <img src="/el.jpeg" alt="Ernest" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Ernest</h4>
                  <p className="text-emerald-600 font-semibold text-xs mb-3">Guest Speaker</p>
                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    Expert in emissions reduction and CNG development. Focuses on building climate-aligned portfolios for verifiable GHG reductions.
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#0A66C2] rounded-lg transition-colors"><Linkedin className="w-4 h-4" /></a>
                    <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-black rounded-lg transition-colors"><Twitter className="w-4 h-4" /></a>
                  </div>
                </div>

                {/* Speaker 3 */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4 border-4 border-emerald-50 shadow-sm bg-slate-100 shrink-0">
                    <img src="/qw.jpeg" alt="Martijn" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Martijn</h4>
                  <p className="text-emerald-600 font-semibold text-xs mb-3">Guest Speaker</p>
                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    Technical project leader with extensive experience in carbon credit commercialization across multiple African nations.
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#0A66C2] rounded-lg transition-colors"><Linkedin className="w-4 h-4" /></a>
                    <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-black rounded-lg transition-colors"><Twitter className="w-4 h-4" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="hidden lg:block lg:sticky lg:top-40 space-y-6"
          >
            {EventDetailsCard}

            <div className="bg-emerald-950 p-6 md:p-8 rounded-3xl text-emerald-50 text-center relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
              <Globe className="w-8 h-8 md:w-10 md:h-10 mx-auto text-emerald-400 mb-4 relative z-10" />
              <h4 className="text-base md:text-lg font-bold text-white mb-2 relative z-10">Have questions?</h4>
              <p className="text-xs md:text-sm text-emerald-200/80 mb-6 relative z-10">Reach out to the OAFN coordinating team regarding this event.</p>
              <Link href="/contact" className="inline-block bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2 px-5 md:py-2.5 md:px-6 rounded-lg transition-colors relative z-10 text-xs md:text-sm">
                Contact Us
              </Link>
            </div>
          </motion.div>
          
        </div>
      </div>
    </>
  );
}

function Loader2({ className }) {
  return (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
}

export default function EventDetailsPage() {
  return (
    <main className="min-h-screen bg-slate-50 selection:bg-emerald-200 selection:text-emerald-900 pt-16 md:pt-24 flex flex-col">
      <Navbar />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-emerald-600" />
        </div>
      }>
        <EventDetailsContent />
      </Suspense>
      <Footer />
    </main>
  );
}