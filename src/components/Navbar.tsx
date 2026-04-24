"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full bg-[#030303]/70 backdrop-blur-md border-b border-white/5"
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-4 w-full max-w-7xl">
        <span className="text-white font-black tracking-tighter text-lg uppercase">
          Arshid<span className="text-cyan-400">.</span>
        </span>
        <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-neutral-400">
          <Link href="#about" className="hover:text-white transition-colors duration-300">About</Link>
          <Link href="#experience" className="hover:text-white transition-colors duration-300">Experience</Link>
          <Link href="#projects" className="hover:text-cyan-400 transition-colors duration-300">Data Builds</Link>
          <Link href="#audio" className="hover:text-purple-500 transition-colors duration-300">Audio</Link>
        </div>
        {/* Mobile minimal icon (optional) */}
        <div className="md:hidden w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </div>
      </div>
    </motion.nav>
  );
}
