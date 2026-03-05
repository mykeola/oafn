// components/CTASection.jsx
"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Users, Megaphone, Handshake, Leaf } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 px-4 bg-emerald-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-green-200 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-slate-900 leading-tight"
        >
          Get Involved &
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-green-500">Make an Impact</span>
        </motion.h2>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
          Whether you want to volunteer, join our advocacy campaigns, or support sustainable development initiatives, we want to hear from you.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10"
        >
          <Link href="/contact" className="inline-block bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold px-10 py-4 rounded-full text-lg hover:opacity-90 transition-opacity shadow-lg shadow-emerald-500/25">
            Contact Us Today
          </Link>
        </motion.div>

        {/* Action Pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
            Ways to collaborate
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
              <Users className="w-4 h-4 text-emerald-500" /> Peer Review Teams
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
              <Megaphone className="w-4 h-4 text-emerald-500" /> Advocacy Campaigns
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
              <Handshake className="w-4 h-4 text-emerald-500" /> Strategic Partnerships
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
              <Leaf className="w-4 h-4 text-emerald-500" /> Organic Development
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;