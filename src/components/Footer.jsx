// components/Footer.jsx
import Link from "next/link";
import { Leaf, Facebook, Linkedin, Instagram, Twitter } from "lucide-react";
import Image from "next/image"; // <-- Added Next.js Image component

const Footer = () => {
  return (
    <footer className="bg-emerald-950 py-16 px-4 border-t border-emerald-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 shadow-inner shrink-0 overflow-hidden">
                          <Image 
                            src="/oafn-logo.png" // <-- Pointing to your public folder
                            alt="OAFN Logo"
                            width={40}
                            height={40}
                            className="object-contain w-full h-full"
                            priority
                          />
                        </div>
              <span className="text-white font-bold text-xl tracking-tight">OAFN</span>
            </div>
            <p className="text-sm text-emerald-100/60 leading-relaxed mb-6">
              Advancing Organic Agriculture and Agroecology in Nigeria for Healthy Ecosystems, Empowered Farmers, and Trusted Food Systems.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-emerald-800 hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-emerald-800 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-emerald-800 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-400 hover:bg-emerald-800 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Directory & Products */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Explore</h4>
            <div className="flex flex-col gap-3">
              <Link href="/directory" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">National Directory</Link>
              <Link href="/products" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Verified Products</Link>
              <Link href="/pgs" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">PGS Certification & Guidelines</Link>
              <Link href="/standards" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">National Organic Standards</Link>
              <Link href="/contact" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Research Reports</Link>
              <Link href="/contact" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Policy Briefs</Link>
            </div>
          </div>

          {/* Organization */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Organization</h4>
            <div className="flex flex-col gap-3">
              <Link href="/about" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">About Us</Link>
              <Link href="/membership" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Membership</Link>
              <Link href="/events" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">News & Events</Link>
              <Link href="/contact" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Contact</Link>
              <Link href="/events" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Training Manuals</Link>
              <Link href="/contact" className="text-sm text-emerald-100/60 hover:text-emerald-400 transition-colors">Case Studies</Link>

            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm text-emerald-100/60">
              <Link href="mailto:organicagriculturefoundationof@gmail.com">organicagriculturefoundationof@gmail.com</Link>
              <Link href="mailto:oafn.pgs@gmail.com">oafn.pgs@gmail.com</Link>
              <p className="mt-2 text-xs italic text-emerald-500">Reg. No. CAC/IT/NO 40722</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-emerald-900/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-emerald-100/40">
            Powered by <Link href="https://wa.me/2349075199201" >Mivex Capital Group.</Link>
          </p>
          <p className="text-xs text-emerald-100/40">
            © {new Date().getFullYear()} Organic Agriculture Foundation of Nigeria (OAFN). All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-emerald-100/40 hover:text-emerald-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-emerald-100/40 hover:text-emerald-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;