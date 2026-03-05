"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "OAFN's PGS certification opened up premium urban markets for our cooperative. We no longer rely on exploitative middlemen to sell our harvests.",
    name: "Ibrahim Abba",
    role: "Cooperative Leader",
    region: "Kano State",
  },
  {
    quote:
      "The capacity building workshops transformed our soil health. We've seen a 40% increase in yield without buying a single drop of synthetic fertilizer.",
    name: "Amina Yusuf",
    role: "Organic Farmer",
    region: "Oyo State",
  },
  {
    quote:
      "Being part of the national directory means buyers find us easily. It has been a complete game-changer for our organic processing business.",
    name: "Chuka Nwosu",
    role: "Agro-Processor",
    region: "Enugu State",
  },
  {
    quote:
      "The transition to agroecology was daunting at first, but OAFN's extension services and peer review teams guided us every step of the way.",
    name: "Sarah Balogun",
    role: "PGS Coordinator",
    region: "Ogun State",
  },
  {
    quote:
      "As a retailer, being able to trace our inventory back to verified OAFN farmers gives our customers absolute peace of mind.",
    name: "David Okeke",
    role: "Retail Partner",
    region: "FCT Abuja",
  },
];

const TestimonialsSection = () => {
  // We duplicate the array to create a seamless, never-ending loop
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-white overflow-hidden border-b border-slate-100">
      <div className="max-w-4xl mx-auto text-center px-4 mb-16 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-slate-900"
        >
          Trusted by farmers who are <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-green-500">transforming agriculture</span>
        </motion.h2>
        <p className="mt-6 text-lg text-slate-600">
          Join thousands of practitioners building a sustainable food system across Nigeria.
        </p>
      </div>

      {/* The Marquee Container */}
      <div className="relative flex overflow-hidden">
        {/* Fading gradient edges to make the cards "disappear" smoothly */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-linear-to-r from-white to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-linear-to-l from-white to-transparent pointer-events-none"></div>

        {/* The Framer Motion Animated Track */}
        <motion.div
          className="flex gap-6 px-6 items-stretch w-max"
          // This tells Framer Motion to move the track from 0 to -50% width
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 40, // Change this number to make it scroll faster or slower
          }}
        >
          {doubled.map((t, i) => (
            <div
              key={i}
              className="shrink-0 w-90 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <p className="text-base text-slate-700 leading-relaxed mb-8 italic">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-linear-to-br from-emerald-100 to-green-200 rounded-full flex items-center justify-center text-emerald-700 font-bold text-lg border border-emerald-300">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-emerald-600 font-medium">{t.role}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.region}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;