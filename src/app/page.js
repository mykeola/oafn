// app/page.jsx
"use client"
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogoTicker from "@/components/LogoTicker"; 
import ProductSuite from "@/components/ProductSuite";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FeaturesSection from "@/components/FeaturesSection";
import ValueProps from "@/components/ValueProps";
import TestimonialsSection from "@/components/TestimonialsSection";
import { 
  Target, Eye, Leaf, Users, ShieldCheck, Sprout, Globe, Award, 
  Heart, Scale, TreeDeciduous, BookOpen, LineChart 
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const entities = [
    "Organic farmers",
    "Agroecology practitioners",
    "Cooperatives and associations",
    "Processors and market actors",
    "Organic input producers",
    "Researchers",
    "Civil society organizations",
    "Private enterprises",
    "Policy stakeholders"
  ];

  const fourPrinciples = [
    { icon: Heart, title: "Leadership", desc: "OAFN unifies practitioners, harmonize sector initiatives, and represent Nigeria’s organic movement at national, regional, and international levels." },
    { icon: TreeDeciduous, title: "PGS", desc: "We develop and implement a transparent & locally adapted certification system that enables smallholder farmers to access markets, build consumer trust, and reduce certification barriers." },
    { icon: Scale, title: "Organic Farm Development", desc: "OAFN strengthens organic crop & livestock production through farmer field schools, PGS groups, climate-smart practices, expansion of organic and in-conversion farmland, & ongoing technical advisory support." },
    { icon: Leaf, title: "Capacity Building", desc: "We build the capacity of farmers and practitioners through structured training programs, extension services, youth and women empowerment initiatives, and institutional strengthening across the value chain." }
  ];

  return (
    <main className="min-h-screen bg-white selection:bg-emerald-200 selection:text-emerald-900">
      <Navbar />
      <HeroSection />
      <LogoTicker />
      
      <FeaturesSection />
      <ProductSuite />
      
      {/* NEW: Foundation Section */}
      <section className="py-16 md:py-24 px-4 max-w-6xl mx-auto border-b border-slate-100">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">The Foundation</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              The Foundation serves as a unifying platform for organic & sustainable food producers, processors & service providers in Nigeria:
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              It embodies various entities all committed to producing safe, healthy, environmentally sustainable, and economically viable food.
            </p>
            
            <h3 className="text-xl font-bold text-slate-900 mb-4">The Importance & Benefits</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {entities.map((entity, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-700 text-sm font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  {entity}
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              // FIXED: Replaced justify-center mx-auto with justify-start so it aligns with text nicely on mobile
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Link 
                href="/about" 
                className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center text-sm font-semibold px-8 py-3.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/25"
              >
                About Us
              </Link>
            </motion.div>
          </div>

          {/* FIXED: Changed grid-cols-2 to grid-cols-1 sm:grid-cols-2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fourPrinciples.map((principle, i) => (
              <div key={i} className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 hover:shadow-sm transition-shadow">
                <principle.icon className="w-8 h-8 text-emerald-600 mb-4" />
                <h4 className="font-bold text-slate-900 mb-2">{principle.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <ValueProps />
      <TestimonialsSection />
      
      <CTASection />
      <Footer />
    </main>
  );
}