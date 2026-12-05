"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#tentang", label: "Tentang" },
  { href: "#proyek", label: "Proyek" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#perjalanan", label: "Perjalanan" },
  { href: "#kontak", label: "Kontak" },
];

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400"
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-lg"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#atas"
            className="group flex items-center gap-2 font-bold tracking-tight text-slate-100"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-sky-400 to-cyan-500 text-sm font-black text-slate-950">
              AI
            </span>
            <span className="hidden sm:inline">
              anwar<span className="text-sky-400">.dev</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-1.5 text-sm text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-slate-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#kontak"
            className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-sm font-medium text-sky-300 transition-colors hover:bg-sky-500/20 md:hidden"
          >
            Kontak
          </a>
          <a
            href="#kontak"
            className="hidden rounded-lg bg-sky-500 px-4 py-1.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 md:inline-flex"
          >
            Ajak Kerja Sama
          </a>
        </nav>
      </header>

      <motion.a
        href="#atas"
        aria-label="Kembali ke atas"
        initial={false}
        animate={{ opacity: showTop ? 1 : 0, y: showTop ? 0 : 16 }}
        className={cn(
          "fixed bottom-6 right-6 z-40 grid h-10 w-10 place-items-center rounded-full border border-slate-700 bg-slate-900/90 text-slate-300 backdrop-blur transition-colors hover:border-sky-500/60 hover:text-sky-300",
          !showTop && "pointer-events-none",
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </motion.a>
    </>
  );
}
