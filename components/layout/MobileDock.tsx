"use client";

import Link from "next/link";
import { House, Tv, Clapperboard, CircleUserRound, Bookmark } from "lucide-react";

const items = [
  { href: "/", label: "Accueil", Icon: House },
  { href: "/series", label: "Séries", Icon: Tv },
  { href: "/movies", label: "Films", Icon: Clapperboard },
  { href: "/my-list", label: "Ma liste", Icon: Bookmark },
];

export default function MobileDock() {
  return (
    <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-[60] grid h-[68px] grid-cols-5 items-center border-t border-white/10 bg-[#090b12]/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,.35)] backdrop-blur-xl md:hidden">
      {items.slice(0, 2).map(({ href, label, Icon }) => (
        <Link key={href} href={href} className="flex flex-col items-center gap-1 text-[10px] font-medium text-white/65 transition-colors hover:text-white">
          <Icon size={21} strokeWidth={2.1} />{label}
        </Link>
      ))}
      <Link href="/" aria-label="Prime Ciné - Accueil" className="-mt-5 flex h-[62px] items-center justify-center rounded-full bg-[#090b12]">
        <svg viewBox="0 0 120 100" className="h-[58px] w-[58px] drop-shadow-[0_0_15px_rgba(237,16,43,.6)]" aria-hidden="true"><path d="M18 78 28 17c2-10 16-12 21-2l18 36 9-36c3-12 19-12 22 0l7 63" stroke="#ed102b" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M28 52c10-15 20-15 31 0 10 15 20 15 31 0" stroke="#ff5265" strokeWidth="4" strokeLinecap="round" fill="none"/></svg>
      </Link>
      {items.slice(2).map(({ href, label, Icon }) => (
        <Link key={href} href={href} className="flex flex-col items-center gap-1 text-[10px] font-medium text-white/65 transition-colors hover:text-white">
          <Icon size={21} strokeWidth={2.1} />{label}
        </Link>
      ))}
    </nav>
  );
}
