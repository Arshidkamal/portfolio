"use client";

import { motion, useSpring, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export function Cursor() {
  const [isMounted, setIsMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 200, mass: 0.5 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 200, mass: 0.5 });
  const parallaxX = useSpring(mouseX, { damping: 50, stiffness: 100, mass: 2 });
  const parallaxY = useSpring(mouseY, { damping: 50, stiffness: 100, mass: 2 });

  useEffect(() => {
    setIsMounted(true);
    const updateMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", updateMouse);
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener("mousemove", updateMouse);
      document.body.style.cursor = 'auto';
    };
  }, [mouseX, mouseY]);

  if (!isMounted) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] rounded-full pointer-events-none z-[100] flex items-center justify-center"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 border border-cyan-400/30 rounded-full pointer-events-none z-[99] flex items-center justify-center"
        style={{
          x: parallaxX,
          y: parallaxY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
