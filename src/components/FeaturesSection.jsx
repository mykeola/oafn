// components/FeaturesSection.jsx
"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Users, TrendingUp, BookOpen, Sprout, Store } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Participatory Guarantee Systems",
    description: "A transparent, locally adapted, and cost-effective certification system enabling smallholder farmers to access markets and build consumer trust.",
    tags: ["Certification", "Trust", "PGS"],
  },
  {
    icon: Users,
    title: "Capacity Building",
    description: "Structured training programs, farmer field schools, and extension services empowering youth, women, and practitioners.",
    tags: ["Training", "Youth", "Women"],
  },
  {
    icon: TrendingUp,
    title: "Market Development",
    description: "Promoting value addition, processing, branding, and improving access to both local and export markets for organic produce.",
    tags: ["Export", "Local Markets"],
  },
  {
    icon: BookOpen,
    title: "Policy & Advocacy",
    description: "Engaging government institutions to promote organic-friendly policies and harmonized standards for sector growth.",
    tags: ["Policy", "Government"],
  },
  {
    icon: Sprout,
    title: "Organic Production Support",
    description: "Strengthening crop and livestock production through demonstration farms and climate-smart practices.",
    tags: ["Livestock", "Crops"],
  },
  {
    icon: Store,
    title: "Value Chain Integration",
    description: "Connecting input producers, farmers, processors, and retailers into a seamless, sustainable economic engine.",
    tags: ["Logistics", "B2B"],
  }
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const FeaturesSection = () => {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm">What We Do</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-2">Our Core Pillars</h2>
        </motion.div>

        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <motion.div key={feature.title} variants={item} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-linear-to-br group-hover:from-emerald-500 group-hover:to-green-600 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-emerald-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {feature.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;