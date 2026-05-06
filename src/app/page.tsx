"use client";

import { motion } from "framer-motion";
import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Globe, UserCircle, Music, Mail, Sparkles } from "lucide-react";

import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#030303] text-white overflow-x-hidden selection:bg-cyan-400 selection:text-black">
      
      {/* Global Ambient Texture (Matches Hero) */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <Navbar />
      <Hero />

      {/* About Section */}
      <section id="about" className="py-32 px-6 md:px-12 max-w-5xl mx-auto text-center md:text-left flex flex-col items-center gap-12 relative z-10">
        <motion.div 
          className="flex-1 flex flex-col items-center md:items-start"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
        >
          {/* Tagline Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2 text-[10px] md:text-xs font-mono border border-white/10 text-neutral-300 bg-[#0A0A0A]/80 backdrop-blur-md uppercase tracking-[0.3em] shadow-xl">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Identity
          </div>

          {/* Cinematic Header */}
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
              ABOUT <span className="text-cyan-400">ME.</span>
            </h2>
          </div>

          <p className="text-xl md:text-3xl font-display font-light leading-relaxed text-neutral-400 max-w-4xl text-center md:text-left">
            I am an aspiring Data Analyst currently pursuing my M.Sc. in Computer Science (Data Analytics). 
            Deeply passionate about turning data into <span className="text-white font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">actionable insights</span> through Exploratory Data Analysis, 
            machine learning, and predictive modeling. 
            <br className="hidden md:block"/><br className="hidden md:block"/>
            I complement this analytical mindset with my creative background as a <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-medium">musician and audio producer</span>.
          </p>
        </motion.div>
      </section>

      <div id="experience" className="relative z-10">
        <ExperienceTimeline />
      </div>

      <div id="projects" className="relative z-10">
        <BentoGrid />
      </div>

      {/* Music & Audio Section */}
      <section id="audio" className="py-32 px-6 md:px-12 max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
          className="mb-16 text-center md:text-left"
        >
          {/* Cinematic Header */}
          <div className="mb-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
              SONIC <span className="text-purple-500">CANVAS.</span>
            </h2>
          </div>
          
          <p className="text-neutral-400 text-lg md:text-xl font-light max-w-2xl mx-auto md:mx-0">
            Where frequencies meet creativity. Beyond data pipelines, I produce and perform music.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            className="p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 hover:border-purple-500/50 transition-colors duration-500 group relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, type: "spring", bounce: 0.2 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-full bg-[#030303] flex items-center justify-center border border-white/10 mb-8 text-purple-400 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-500 ease-out">
                <Music size={26} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Cover Song Uploads</h3>
              <p className="text-neutral-400 font-light leading-relaxed">
                Uploaded a cover of <span className="text-white font-medium">"PooveSem Poove"</span> on Apple Music and Spotify (Dec 2023). Took it from arrangement through performance and final mastering.
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 hover:border-cyan-400/50 transition-colors duration-500 group relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1, type: "spring", bounce: 0.2 }}
          >
            <div className="absolute inset-0 bg-gradient-to-bl from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#030303] border border-white/10 text-cyan-400 mb-8 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-500 ease-out">
                <span className="font-bold tracking-widest text-[10px]">LIVE</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Live Performance</h3>
              <p className="text-neutral-400 font-light leading-relaxed">
                Member of <span className="text-white font-medium">"Vibez"</span>, securing first prize at Sarga '22. Served as Music Club Coordinator at Farook College, managing talent development and campus events.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16 py-12 px-6 bg-[#030303] relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-xs text-neutral-500 tracking-wider uppercase">© {new Date().getFullYear()} Arshid Kamal. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com/in/arshidkamal" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-cyan-400 transition-colors duration-300">
              <UserCircle size={22} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-cyan-400 transition-colors duration-300">
              <Globe size={22} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-purple-500 transition-colors duration-300">
              <Music size={22} strokeWidth={1.5} />
            </a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors duration-300">
              <Mail size={22} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
