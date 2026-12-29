"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, ChevronDown, Menu, X, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/lib/supabase/auth-actions";

interface NavbarClientProps {
  isAuthenticated: boolean;
  initials: string;
  displayName: string;
  role: string | null;
}

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/movies", label: "Films" },
  { href: "/series", label: "Séries" },
  { href: "/zero-couple", label: "Zéro Couple" },
  { href: "/categories", label: "Catégories" },
  { href: "/my-list", label: "Ma Liste" },
];

export default function NavbarClient({ isAuthenticated, initials, displayName, role }: NavbarClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-colors duration-300",
        scrolled ? "bg-void/95 backdrop-blur-md shadow-lg shadow-black/40" : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-[1800px] items-center justify-between px-4 md:px-10">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group" aria-label="Prime Ciné - Accueil">
            <motion.div
              initial={{ rotate: -8, opacity: 0, scale: .8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={...[truncated
