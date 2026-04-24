"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Data Analyst Intern",
    company: "CanData.ai, Bengaluru",
    date: "Jan 2026 – March 2026",
    details: [
      "Architected a PySpark data pipeline to ingest and process 33,666 video-level records from major news channels using the YouTube Data API.",
      "Developed an XGBoost classification model achieving a 0.64 accuracy rate and 0.63 F1-score for audience engagement prediction.",
      "Engineered advanced temporal and historical features to capture long-term channel performance trends."
    ]
  },
  {
    role: "Data Science Intern",
    company: "Luminar Technolab, Kochi",
    date: "Feb 2024 – May 2024",
    details: [
      "Executed end-to-end data preprocessing, EDA, and ML model development on real-world client datasets.",
      "Designed interactive dashboards using Matplotlib and Seaborn to surface actionable business KPIs for stakeholders."
    ]
  }
];

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Tracks scroll progress to animate the timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-6 md:px-12 max-w-4xl mx-auto w-full relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-20 text-center md:text-left"
      >
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase">
          Professional <span className="text-cyan-400">Trajectory.</span>
        </h2>
      </motion.div>

      <div className="relative ml-3 md:ml-0 md:pl-8 space-y-24">
        {/* The Animated Background Line */}
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10 hidden md:block" />
        
        {/* The Animated Foreground Line (Fills on Scroll) */}
        <motion.div 
          style={{ height: lineHeight }}
          className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-cyan-400 to-purple-500 hidden md:block origin-top shadow-[0_0_15px_rgba(34,211,238,0.5)]" 
        />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, type: "spring", bounce: 0.2 }}
            className="relative pl-8 md:pl-0"
          >
            {/* Glowing Node that pulses */}
            <div className="absolute w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] left-[-1.35rem] md:left-[-2.35rem] top-1.5 animate-pulse" />
            
            <div className="flex flex-col md:flex-row md:items-baseline gap-3 mb-6">
              <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">{exp.role}</h3>
              <span className="text-purple-400 font-mono text-sm hidden md:inline">@</span>
              <span className="text-neutral-400 text-lg md:text-xl font-light">{exp.company}</span>
            </div>
            
            <div className="mb-6 inline-flex px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-neutral-300 bg-[#0A0A0A]/80 backdrop-blur-md shadow-lg">
              {exp.date}
            </div>

            <ul className="space-y-4 text-neutral-400 font-light leading-relaxed">
              {exp.details.map((detail, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-cyan-400/50 before:rounded-full"
                >
                  {detail}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}