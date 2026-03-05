// components/ValueProps.jsx
"use client";
import { motion } from "framer-motion";
import { Users, Leaf, TrendingUp, Globe } from "lucide-react";

const props = [
  {
    icon: Users,
    title: "Farmer-Centric Networks",
    description:
      "Join a supportive community of practitioners, cooperatives, and experts dedicated to sharing indigenous knowledge and modern agroecological techniques.",
  },
  {
    icon: Leaf,
    title: "Cost-Effective Certification",
    description:
      "Bypass expensive third-party auditors with our Participatory Guarantee Systems (PGS), a peer-review model designed specifically for smallholder realities.",
  },
  {
    icon: TrendingUp,
    title: "Premium Market Access",
    description:
      "Connect directly with local and export buyers who actively seek and pay a premium for verified, safe, and ecologically grown produce.",
  },
  {
    icon: Globe,
    title: "Climate & Economic Resilience",
    description:
      "Adopt regenerative practices that conserve water, rebuild degraded soil, protect biodiversity, and secure your livelihood against changing climate patterns.",
  },
];

const ValueProps = () => {
  return (
    <section className="py-24 px-4 bg-slate-50 border-y border-slate-100">
      <div className="max-w-6xl mx-auto">
        {/* Top Feature Labels */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {["Healthier Soil", "Better Margins", "Stronger Communities ✨"].map((label) => (
            <span
              key={label}
              className="text-sm font-semibold text-emerald-700 bg-emerald-100/80 px-5 py-2.5 rounded-full border border-emerald-200"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Value Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {props.map((prop, i) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-emerald-950 rounded-2xl p-8 md:p-10 text-white group hover:scale-[1.02] hover:shadow-xl hover:shadow-emerald-900/20 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-emerald-800/50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/40 transition-colors">
                <prop.icon className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{prop.title}</h3>
              <p className="text-base text-emerald-100/70 leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;