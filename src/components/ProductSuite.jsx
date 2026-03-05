// components/ProductSuite.jsx
"use client";
import { motion } from "framer-motion";
import { Heart, Globe, Scale, Sprout } from "lucide-react";

const principles = [
  { icon: Heart, title: "Health", desc: "Sustaining soil, plant, animal, human, and planetary health as one interconnected system." },
  { icon: Globe, title: "Ecology", desc: "Working with living ecological systems and natural cycles, emulating and helping sustain them." },
  { icon: Scale, title: "Fairness", desc: "Building equitable relationships and stewardship of shared resources for all parties." },
  { icon: Sprout, title: "Care", desc: "Managing agriculture responsibly to protect the health and well-being of current and future generations." },
];

const ProductSuite = () => {
  return (
    <section className="py-24 px-4 bg-emerald-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        <p className="text-center text-sm font-semibold text-emerald-400 uppercase tracking-widest mb-3">
          The Four Global Principles
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-center text-white mb-6"
        >
          Why Choose Organic?
        </motion.h2>
        <p className="text-emerald-100/70 text-center max-w-2xl mx-auto mb-16 text-lg">
          Organic agriculture integrates traditional knowledge with modern science to promote fair relationships and a good quality of life while avoiding synthetic chemicals.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors group"
            >
              <div className="w-14 h-14 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/30 transition-colors">
                <p.icon className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {p.title}
              </h3>
              <p className="text-sm text-emerald-100/70 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSuite;