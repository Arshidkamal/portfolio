"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Database, Cpu, MessageSquare } from "lucide-react";
import { MouseEvent } from "react";

interface BentoItemProps {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  className?: string;
  delay?: number;
}

function BentoItem({ title, description, tags, icon, className, delay = 0 }: BentoItemProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay, type: "spring", bounce: 0.2 }}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-3xl bg-[#0A0A0A] border border-white/10 p-8 flex flex-col justify-between transition-colors duration-500 hover:border-white/20 ${className}`}
    >
      {/* Spotlight Hover Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(34, 211, 238, 0.1),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-full bg-[#030303] flex items-center justify-center border border-white/10 mb-8 text-cyan-400 group-hover:scale-110 group-hover:text-purple-400 group-hover:shadow-[0_0_20px_rgba(138,43,226,0.3)] transition-all duration-500 ease-out">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
        <p className="text-neutral-400 font-light leading-relaxed mb-8">{description}</p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
        {tags.map((tag) => (
          <span key={tag} className="px-3 py-1.5 text-xs font-mono rounded-full bg-[#030303]/80 border border-white/5 text-neutral-300 backdrop-blur-sm">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function BentoGrid() {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-20 text-center md:text-left"
      >
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase">
          Featured <span className="text-cyan-400">Builds.</span>
        </h2>
        <p className="text-neutral-400 text-lg md:text-xl font-light max-w-2xl">
          End-to-end data pipelines, predictive models, and intelligent systems deployed for real-world impact.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Project 1 - Spans 2 columns */}
        <BentoItem
          className="md:col-span-2"
          title="YouTube Engagement Analytics & Prediction System"
          description="Engineered a scalable data pipeline collecting 33,000+ video records via the YouTube Data API v3. Deployed the best-fit XGBoost model (0.64 accuracy) as an interactive Streamlit web application for real-time engagement prediction."
          tags={["Python", "PySpark", "PostgreSQL", "XGBoost", "Power BI"]}
          icon={<Database size={26} strokeWidth={1.5} />}
          delay={0.1}
        />
        
        {/* Project 2 - Spans 1 column */}
        <BentoItem
          className="md:col-span-1"
          title="Used Car Price Prediction System"
          description="Built a regression-based ML pipeline, benchmarking multiple models to find the strongest generalization. The tuned Random Forest Regressor achieved an R² of 0.96 with low RMSE."
          tags={["Python", "Pandas", "Scikit-learn"]}
          icon={<Cpu size={26} strokeWidth={1.5} />}
          delay={0.2}
        />

        {/* Project 3 - Spans 3 columns */}
        <BentoItem
          className="md:col-span-3"
          title="AI-Powered Career Guidance Chatbot"
          description="Developed a Streamlit app delivering personalized career recommendations based on automated resume analysis and NLP processing. Designed to intelligently bridge the gap between candidate profiles and market demands."
          tags={["Python", "Streamlit", "PyPDF2", "NLP"]}
          icon={<MessageSquare size={26} strokeWidth={1.5} />}
          delay={0.3}
        />
      </div>
    </section>
  );
}