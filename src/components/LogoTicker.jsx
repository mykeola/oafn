"use client";
import React from 'react';
import { motion } from "framer-motion";

const partners = [
  { name: "AgriTrust Group", color: "#059669" },      // emerald-600
  { name: "EcoFarms Network", color: "#16a34a" },     // green-600
  { name: "GreenVest Credit", color: "#0d9488" },     // teal-600
  { name: "National Seed Co.", color: "#65a30d" },    // lime-600
  { name: "BioYield Partners", color: "#10b981" },    // emerald-500
  { name: "AgroClimate Org", color: "#0f766e" },      // teal-700
  { name: "Harvest Logistics", color: "#047857" },    // emerald-700
];

const LogoTicker = () => {
  // We duplicate the array to create a seamless, never-ending loop.
  // Translating by -50% means it will scroll exactly one full set of partners before instantly looping.
  const repeatedPartners = [...partners, ...partners];

  return (
    <section className="py-12 bg-white overflow-hidden border-b border-slate-100">
      <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-slate-400 mb-8 px-4">
        Trusted by leading agricultural organizations and partners
      </p>
      
      {/* Container with relative positioning for the fading edges */}
      <div className="relative flex overflow-hidden">
        
        {/* Fading gradient edges to make logos enter and exit smoothly */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-linear-to-r from-white to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-linear-to-l from-white to-transparent pointer-events-none"></div>
        
        {/* The Framer Motion Animated Track */}
        <motion.div 
          className="flex w-max items-center gap-12 md:gap-20 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30, // Change this to speed up or slow down the ticker (lower is faster)
          }}
        >
          {repeatedPartners.map((partner, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            >
              {/* Colored Logo Box */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-sm"
                style={{ backgroundColor: partner.color }}
              >
                {partner.name.charAt(0)}
              </div>
              
              {/* Partner Name */}
              <span className="text-lg font-bold text-slate-600 whitespace-nowrap tracking-tight">
                {partner.name}
              </span>
            </div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};

export default LogoTicker;