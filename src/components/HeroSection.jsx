// // components/HeroSection.jsx
// "use client";
// import { motion } from "framer-motion";
// import Link from "next/link";

// const HeroSection = () => {
//   return (
//     <section className="relative pt-36 pb-20 px-4 overflow-hidden bg-emerald-50/50">
//       <div className="absolute top-40 right-[15%] w-6 h-6 text-emerald-500 opacity-60">
//         <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
//       </div>
//       <div className="absolute top-60 right-[10%] w-10 h-10 text-emerald-400 opacity-40">
//         <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
//       </div>

//       <div className="max-w-4xl mx-auto text-center z-10 relative">
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 leading-[0.95]"
//         >
//           Advancing Organic
//           <br />
//           <span className="inline-flex items-baseline gap-4 mt-2">
//             Agriculture{" "}
//             <span className="relative">
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-500">Agroecology</span>
//               <svg className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)]" viewBox="0 0 200 80" fill="none">
//                 <rect x="2" y="2" width="196" height="76" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" rx="4" opacity="0.5"/>
//                 <rect x="0" y="0" width="8" height="8" fill="#10b981" rx="1" />
//                 <rect x="192" y="0" width="8" height="8" fill="#10b981" rx="1" />
//                 <rect x="0" y="72" width="8" height="8" fill="#10b981" rx="1" />
//                 <rect x="192" y="72" width="8" height="8" fill="#10b981" rx="1" />
//               </svg>
//             </span>
//           </span>
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.2 }}
//           className="mt-10 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
//         >
//           Fostering healthy ecosystems, empowering farmers, and building trusted food systems through transparent, community-led certification.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.35 }}
//           className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
//         >
//           <Link href="/directory" className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-green-500 text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity text-base shadow-lg shadow-emerald-500/25">
//             Explore Directory
//           </Link>
//           <Link href="/products" className="w-full sm:w-auto bg-white border border-slate-200 text-slate-800 font-semibold px-8 py-4 rounded-xl hover:bg-slate-50 transition-colors text-base shadow-sm">
//             View Organic Products
//           </Link>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5, delay: 0.5 }}
//           className="mt-12 inline-flex items-center gap-2 border border-emerald-100 rounded-full px-5 py-2.5 bg-white shadow-sm"
//         >
//           <span className="text-emerald-500">🌱</span>
//           <span className="font-bold text-slate-900">Est. 2007</span>
//           <span className="text-sm text-slate-500">National Coordinating Institution</span>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


// components/HeroSection.jsx
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative pt-36 pb-20 px-4 overflow-hidden">
      
      {/* 1. The Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1592079927431-3f8ced0dacc6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" 
        }}
      />
      
      {/* 2. The Green Color Overlay */}
      {/* We use 80% opacity (/80) and a small blur so the dark text remains highly readable */}
      <div className="absolute inset-0 z-0 bg-emerald-50/10 backdrop-blur-sm"></div>

      {/* Decorative SVGs (Added z-10 so they sit above the overlay) */}
      <div className="absolute top-40 right-[15%] w-6 h-6 text-emerald-500 opacity-60 z-10">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
      </div>
      <div className="absolute top-60 right-[10%] w-10 h-10 text-emerald-400 opacity-40 z-10">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" /></svg>
      </div>

      {/* Main Content (Must have z-10 and relative positioning to sit on top) */}
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight white/90 leading-[0.95]"
        >
          Advancing Organic
          <br />
          <span className="inline-flex items-baseline gap-4 mt-2">
            Agriculture{" "}
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-green-500">&Agroecology</span>
              <svg className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)]" viewBox="0 0 200 80" fill="none">
                <rect x="2" y="2" width="196" height="76" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" rx="4" opacity="0.5"/>
                <rect x="0" y="0" width="8" height="8" fill="#10b981" rx="1" />
                <rect x="192" y="0" width="8" height="8" fill="#10b981" rx="1" />
                <rect x="0" y="72" width="8" height="8" fill="#10b981" rx="1" />
                <rect x="192" y="72" width="8" height="8" fill="#10b981" rx="1" />
              </svg>
            </span>
            
          </span>
          in Nigeria
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-lg md:text-xl white/90 font-medium max-w-2xl mx-auto leading-relaxed"
        >
          Fostering healthy ecosystems, sustainable food production, food traceability, empowering farmers, and building trusted food systems through transparent, community-led certification.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
        >
          <Link href="/directory" className="w-full sm:w-auto bg-linear-to-r from-emerald-600 to-green-500 text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity text-base shadow-lg shadow-emerald-500/25 border border-emerald-500/50">
            Explore Directory
          </Link>
          <Link href="/products" className="w-full sm:w-auto bg-white/90 backdrop-blur-md border border-slate-200/80 text-slate-800 font-semibold px-8 py-4 rounded-xl hover:bg-white transition-colors text-base shadow-sm">
            View Organic Products
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 inline-flex items-center gap-2 border border-emerald-200/50 rounded-full px-5 py-2.5 bg-white/80 backdrop-blur-md shadow-sm"
        >
          <span className="text-emerald-500">🌱</span>
          <span className="font-bold text-slate-900">Est. 2007</span>
          <span className="text-sm text-slate-600 font-medium">National Coordinating Institution</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;