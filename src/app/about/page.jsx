"use client"
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Target, Eye, Leaf, Users, ShieldCheck, Sprout, Globe, Award, 
  Heart, Scale, TreeDeciduous, BookOpen, LineChart, History
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  const coreValues = [
    { icon: Sprout, title: "Production of Safe Food", desc: "Committed to food security and the highest standards of organic production." },
    { icon: Users, title: "Farmer-Centered", desc: "Driven by participatory development and the empowerment of local producers." },
    { icon: ShieldCheck, title: "Transparency", desc: "Operating with absolute accountability and integrity in all our PGS processes." },
    { icon: Globe, title: "Inclusiveness", desc: "Prioritizing youth, women, and pastoralists to ensure equitable agricultural growth." },
    { icon: Leaf, title: "Sustainability", desc: "Dedicated to environmental stewardship and climate-resilient farming practices." },
    { icon: Award, title: "Professionalism", desc: "Grounded in evidence-based practice, continuous learning, and market excellence." },
  ];

  const fourPrinciples = [
    { icon: Heart, title: "Health", desc: "Sustaining soil, plant, animal, human, and planetary health as one interconnected system." },
    { icon: TreeDeciduous, title: "Ecology", desc: "Working with living ecological systems and natural cycles." },
    { icon: Scale, title: "Fairness", desc: "Building equitable relationships and stewardship of shared resources." },
    { icon: Leaf, title: "Care", desc: "Managing agriculture responsibly for present and future generations." }
  ];

  const benefits = [
    "Enhances soil health",
    "Conserves water",
    "Protects biodiversity",
    "Increases farmer incomes",
    "Creates entrepreneurship opportunities",
    "Delivers safer, nutrient-dense food",
    "Strengthens climate resilience",
    "Reduces environmental risks"
  ];

  const agriculturalChallenges = [
    "Soil degradation",
    "Climate change impacts",
    "Declining productivity",
    "Food safety concerns",
    "Youth unemployment",
    "Farmer–herder conflicts",
    "Increasing dependence on synthetic agrochemicals"
  ];

  const pioneers = [
    "Alh. Ibrahim Abbagubio", "Sarki Abdullahi Ibrahim", "Alh. Suleiman Musa", 
    "Prince Peter Okedare Bakare", "Alh. Muhammed Hakim Jiga", 
    "Prince Ahmed Ademola Balogun", "Dr. Hubibert Kleebeg Lindensh"
  ];

  return (
    <main className="min-h-screen bg-white selection:bg-emerald-200 selection:text-emerald-900 pt-24">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-emerald-950 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
            About <span className="text-emerald-400">OAFN</span>
          </h1>
          <p className="text-lg md:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
            Established in 2007, the Organic Agriculture Foundation of Nigeria is the national unifying platform for safe, healthy, and economically viable food systems.
          </p>
        </div>
      </section>

      {/* The Context Section */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">The Context</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">
              Nigeria’s agricultural sector is at a critical crossroads.
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              While agriculture remains the backbone of rural livelihoods and national food supply, the sector faces escalating challenges including:
            </p>
            
            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {agriculturalChallenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 text-sm font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>

            <p className="text-slate-600 leading-relaxed">
              A major barrier is the high cost of third-party certification. OAFN was established to provide a unified national coordinating platform, utilizing <strong>Participatory Guarantee Systems (PGS)</strong>—a transparent and cost-effective quality assurance mechanism—to provide a credible alternative that strengthens farmer organizations and builds consumer trust.
            </p>
          </div>
          
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden sticky top-32">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-emerald-100 rounded-full blur-2xl opacity-50"></div>
            <h4 className="text-xl font-bold text-slate-900 mb-4">Our History</h4>
            <p className="text-slate-600 leading-relaxed mb-6">
              OAFN was created in 2007 and formally registered in September 2010. It was pioneered by dedicated agricultural visionaries including Alh. Ibrahim Abbagubio, Sarki Abdullahi Ibrahim, and Prince Peter Okedare Bakare.
            </p>
            
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 mb-6">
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

            {/* FIXED: Flex container for side-by-side on desktop, stacked on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6"
            >
              <div className="inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50 text-emerald-700 px-5 py-3 rounded-full text-sm font-semibold shrink-0">
                Registration No. CAC/IT/NO 40722
              </div>
              
              <Link 
                href="/about" 
                className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center text-sm font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/25 shrink-0"
              >
                About Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section> 

      {/* Vision & Mission Split */}
      <section className="bg-emerald-50 py-24 px-4 border-y border-emerald-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              To promote and advance organic agriculture and agroecology in Nigeria through healthy ecosystems, empowered farmers, resilient livelihoods, and trusted food systems.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-emerald-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              To coordinate, promote, and strengthen the sector by empowering producers, implementing inclusive certification, facilitating markets, and advocating for policies that protect health and the environment.
            </p>
          </div>
        </div>
      </section>

      {/* Why Organic Section */}
      <section className="py-24 px-4 max-w-6xl mx-auto border-b border-slate-100">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Organic Agriculture?</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Organic agriculture is a production system that sustains the health of soils, ecosystems, biodiversity, and people. It avoids synthetic fertilizers, pesticides, herbicides, antibiotics, growth regulators, hormone stimulants, and harmful livestock feed additives.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              It integrates traditional knowledge, innovation, and modern science to promote fair relationships and a good quality of life.
            </p>
            
            <h3 className="text-xl font-bold text-slate-900 mb-4">The Importance & Benefits</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700 text-sm font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {fourPrinciples.map((principle, i) => (
              <div key={i} className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <principle.icon className="w-8 h-8 text-emerald-600 mb-4" />
                <h4 className="font-bold text-slate-900 mb-2">{principle.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Goals Section */}
      <section className="bg-slate-50 py-24 px-4 border-b border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Strategy & Long-Term Goals</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Through these specific strategies, OAFN ensures farmers are economically empowered and professionally supported.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Standards Promotion</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Support the harmonization of national standards covering inputs, farm production, processing, handling, storage, and finished products to ensure consumer confidence.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Skills Development</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Facilitate continuous professional development in organic production, certification, quality control, PGS implementation, and marketing.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <LineChart className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">Market Access</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Promote improved farm productivity, post-harvest handling, packaging, branding, and linkages to local, regional, and international markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-24 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            The guiding principles that dictate our approach to sustainable agricultural development across Nigeria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, i) => (
            <div key={i} className="p-8 border border-slate-200 rounded-2xl hover:border-emerald-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white group">
              <value.icon className="w-8 h-8 text-emerald-600 mb-5 group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}