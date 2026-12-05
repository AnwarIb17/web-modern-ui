"use client";

import { motion } from "motion/react";
import { Briefcase, GraduationCap, BookOpen } from "lucide-react";
import { Reveal } from "@/components/aceternity/Reveal";
import { timeline } from "@/lib/data";

const iconMap = [GraduationCap, BookOpen, Briefcase];

export function Journey() {
  return (
    <section id="perjalanan" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
              Perjalanan
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
              Pengalaman &amp; Pendidikan
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-12 pl-6 md:pl-0">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-sky-500/60 via-slate-800 to-transparent md:left-[7.5rem]"
          />

          <div className="space-y-10">
            {timeline.map((item, index) => {
              const Icon = iconMap[index % iconMap.length];
              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="relative md:flex md:gap-8">
                    <div className="mb-3 md:mb-0 md:w-28 md:shrink-0 md:pt-1 md:text-right">
                      <span className="font-mono text-xs tracking-wide text-slate-500">
                        {item.period}
                      </span>
                    </div>

                    <span className="absolute top-1.5 -left-6 grid h-4 w-4 place-items-center rounded-full border border-sky-500/40 bg-slate-950 md:left-[6.85rem]">
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.15 }}
                        className="h-1.5 w-1.5 rounded-full bg-sky-400"
                      />
                    </span>

                    <div className="flex-1 rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-colors hover:border-sky-500/40">
                      <div className="flex items-start gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-sky-500/20 bg-sky-500/10">
                          <Icon className="h-4 w-4 text-sky-400" />
                        </span>
                        <div>
                          <h3 className="font-semibold text-slate-100">
                            {item.title}
                          </h3>
                          <p className="text-sm text-sky-400/90">{item.org}</p>
                          <p className="mt-2 text-sm leading-relaxed text-slate-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
