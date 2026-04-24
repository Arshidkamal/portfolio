"use client";

import { motion, useSpring, useTransform, useMotionValue, Variants } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { Sparkles } from "lucide-react";

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Fluid Mouse Tracking for Parallax
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Heavy, buttery spring physics for the background elements
  const parallaxX = useSpring(mouseX, { damping: 50, stiffness: 100, mass: 2 });
  const parallaxY = useSpring(mouseY, { damping: 50, stiffness: 100, mass: 2 });

  // Translation maps for 3D depth
  const imageX = useTransform(parallaxX, [0, 1], [-20, 20]);
  const imageY = useTransform(parallaxY, [0, 1], [-10, 10]);
  const textX = useTransform(parallaxX, [0, 1], [15, -15]);
  const textY = useTransform(parallaxY, [0, 1], [10, -10]);

  // Safely extract the transform logic out of the JSX
  const imgTranslateX = useTransform(parallaxX, (v) => `${(v - 0.5) * -4}%`);
  const imgTranslateY = useTransform(parallaxY, (v) => `${(v - 0.5) * -4}%`);

  useEffect(() => {
    setIsMounted(true);
    const updateMouse = (e: MouseEvent) => {
      // Normalize mouse coordinates to 0-1 range for the hero parallax
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };

    window.addEventListener("mousemove", updateMouse);
    return () => {
      window.removeEventListener("mousemove", updateMouse);
    };
  }, [mouseX, mouseY]);

  // Kinetic Text Animation
  const textVariants: Variants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 70, damping: 20, staggerChildren: 0.05, delayChildren: 0.2 }
    }
  };

  const charVariants: Variants = {
    hidden: { opacity: 0, y: 100 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  if (!isMounted) return <div className="h-[100svh] bg-[#030303]" />;

  return (
    <section ref={containerRef} className="relative w-full h-[100svh] overflow-hidden bg-[#030303]">

      {/* --- LAYER 1: AMBIENT TEXTURE --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* --- LAYER 2: THE TYPOGRAPHY (Placed BEHIND the image) --- */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none pb-24 md:pb-12 pt-8">
        <motion.div
          style={{ x: textX, y: textY }}
          variants={textVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.div variants={charVariants} className="mb-12 md:mb-16 inline-flex items-center gap-2 rounded-full px-5 py-2 text-[10px] md:text-xs font-mono border border-white/10 text-neutral-300 bg-[#030303]/50 backdrop-blur-md uppercase tracking-[0.3em] shadow-xl">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Data Analyst × Musician
          </motion.div>

          <div className="overflow-hidden">
            <h1 className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-[0.8] text-white whitespace-nowrap drop-shadow-2xl">
              {"ENGINEERING".split("").map((char, i) => (
                <motion.span key={i} variants={charVariants} className="inline-block">{char}</motion.span>
              ))}
            </h1>
          </div>

          <div className="overflow-hidden mt-1 md:mt-2">
            <h1 className="text-[14vw] md:text-[11vw] font-black tracking-tighter leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.7)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.4)] whitespace-nowrap">
              {"THE UNSEEN".split("").map((char, i) => (
                <motion.span key={i} variants={charVariants} className="inline-block">{char === " " ? "\u00A0" : char}</motion.span>
              ))}
            </h1>
          </div>
        </motion.div>
      </div>

      {/* --- LAYER 3: THE CENTERED IMAGE --- */}
      {/* Container marked with 'group' to detect the hover */}
      <div className="absolute inset-0 z-20 flex justify-center items-end pointer-events-none">
        <motion.div
          style={{
            x: imageX,
            y: imageY,
            translateX: imgTranslateX,
            translateY: imgTranslateY
          }}
          className="relative group w-[85%] md:w-[45%] max-w-[600px] h-[80vh] flex justify-center items-end drop-shadow-2xl pointer-events-auto"
        >
          {/* The Magic Line: 
            `grayscale` makes it B&W by default. 
            `group-hover:grayscale-0` returns it to normal color on hover. 
          */}
          <Image
            src="/arshid-hero.webp"
            alt="Arshid Kamal"
            width={800}
            height={1000}
            priority
            className="object-contain object-bottom w-full h-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 cursor-pointer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/10 to-transparent h-[40%] mt-auto pointer-events-none" />
        </motion.div>
      </div>

    </section>
  );
}