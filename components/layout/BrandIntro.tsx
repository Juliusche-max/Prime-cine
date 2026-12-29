"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className={className} fill="none">
      <path d="M18 78 28 17c2-10 16-12 21-2l18 36 9-36c3-12 19-12 22 0l7 63" stroke="#ed102b" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 52c10-15 20-15 31 0 10 15 20 15 31 0" stroke="#ff4a5c" strokeWidth="5" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}

export default function BrandIntro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("prime-intro-seen")) return;
    setShow(true);
    const timer = window.setTimeout(() => { setShow(false); sessionStorage.setItem("prime-intro-seen", "1"); }, 1900);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <AnimatePresence>
      {show && <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .45 }} className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#030303]" aria-label="Prime Ciné loading">
        <motion.div initial={{ scale: .55, y: 18, rotate: -8, opacity: 0 }} animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 150, damping: 12 }} className="relative">
          <div className="absolute inset-0 rounded-full bg-red-600/30 blur-3xl" />
          <BrandMark className="relative h-32 w-36 drop-shadow-[0_0_24px_rgba(237,16,43,.65)]" />
        </motion.div>
        <motion.div initial={{ opacity: 0, letterSpacing: ".8em" }} animate={{ opacity: 1, letterSpacing: ".28em" }} transition={{ delay: .35, duration: .65 }} className="mt-5 text-2xl font-black text-white">PRIME CINÉ</motion.div>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .55, duration: 1 }} className="mt-7 h-[2px] w-36 origin-left bg-gradient-to-r from-red-700 to-red-300" />
      </motion.div>}
    </AnimatePresence>
  );
}
