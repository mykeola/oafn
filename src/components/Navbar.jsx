// components/Navbar.jsx
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, X, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import Image from "next/image"; 

const navItems = [
  "Directory", 
  "Products", 
  "About", 
  // "Events", 
  "Contact"
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('oafn_token');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-emerald-950 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl"
      >
        {/* Brand / Logo Area */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 shadow-inner shrink-0 overflow-hidden">
            <Image 
              src="/oafn-logo.png" 
              alt="OAFN Logo"
              width={40}
              height={40}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
            OAFN
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-sm text-emerald-100/70 hover:text-white transition-colors font-medium"
            >
              {item}
            </Link>
            
          ))}
        </div>
        <Link href="/events/carbon-credit-event" className="text-sm text-emerald-100/70 hover:text-white transition-colors font-medium">Event</Link>

        {/* Desktop Auth/Dashboard Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <Link 
              href="/dashboard" 
              // UPDATED to amber/orange gradient matching the logo's sun/figures
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-orange-900/20 flex items-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4" /> My Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm text-emerald-100/70 hover:text-white transition-colors flex items-center gap-1 font-medium"
              >
                Member Login <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link 
                href="/register" 
                // UPDATED to amber/orange gradient matching the logo's sun/figures
                className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-orange-900/20"
              >
                Join OAFN
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-950 rounded-2xl mt-2 px-6 py-4 flex flex-col gap-4 shadow-2xl md:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-emerald-100/70 hover:text-white text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </Link>
          ))}
          
          <div className="h-px w-full bg-emerald-800/50 my-2" />
          
          {/* Mobile Auth/Dashboard Buttons */}
          {isLoggedIn ? (
            <Link 
              href="/dashboard" 
              // UPDATED for mobile
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center text-sm font-semibold px-5 py-3 rounded-xl mt-2 flex items-center justify-center gap-2" 
              onClick={() => setMobileOpen(false)}
            >
              <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-emerald-100/70 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>
                Member Login
              </Link>
              <Link 
                href="/register" 
                // UPDATED for mobile
                className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center text-sm font-semibold px-5 py-2.5 rounded-full mt-2" 
                onClick={() => setMobileOpen(false)}
              >
                Join OAFN
              </Link>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;