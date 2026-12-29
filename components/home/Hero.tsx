"use client";

import { Title } from "@/lib/types";
import Button from "@/components/ui/Button";
import { Play, Plus, Info, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero({ titles }: { titles: Title[] }) {
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const active = titles[index];

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % titles.length), 8000);
    return () => clearInterval(t);
  }, [titles.length]);

  return (
    <section className="relative h-[60vh] min-h-[420px] max-h-[680px] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 animate-kenburns">
            <Image
              src={active.backdropUrl}
              alt={active.title}
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-fade-up" />
          <div className="absolute inset-0 bg-fade-side" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full max-w-[1800px] mx-auto flex-col justify-end px-4 md:px-10 pb-16 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            {active.isOriginal && (
              <span cl...[truncated
