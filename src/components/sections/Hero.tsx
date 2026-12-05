"use client";

import { motion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { GridBackground } from "@/components/aceternity/GridBackground";
import { Meteors } from "@/components/aceternity/Meteors";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile, stats } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="atas"
      className="relative overflow-hidden border-b border-slate-800/60 pt-32 pb-20"
    >
      <GridBackground />
      <Spotlight className="-top-52 left-0 md:-top-32 md:left-32" fill="#38bdf8" />
      <Meteors number={12} className="opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Badge
              variant="outline"
              className="gap-2 border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </Badge>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-sm font-medium tracking-wide text-sky-400 uppercase"
          >
            Halo, saya {profile.name}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-4xl leading-tight font-extrabold tracking-tight text-transparent md:text-6xl"
          >
            {profile.role} yang peduli pada detail.
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              {profile.headline}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <Button
              asChild
              className="bg-sky-500 font-semibold text-slate-950 hover:bg-sky-400"
            >
              <a href="#proyek">
                Lihat Proyek
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
            >
              <a href="#kontak">
                <Download className="mr-1.5 h-4 w-4" />
                Unduh CV
              </a>
            </Button>
            <span className="flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 md:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-slate-950/80 px-6 py-5">
              <dt className="text-xs tracking-wide text-slate-500 uppercase">
                {s.label}
              </dt>
              <dd className="mt-1 text-2xl font-bold text-slate-100">
                {s.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
