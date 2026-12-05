"use client";

import { motion } from "motion/react";
import { Code2, Server, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Reveal } from "@/components/aceternity/Reveal";
import { skillGroups, tools } from "@/lib/data";

const groupIcon = {
  code: Code2,
  server: Server,
} as const;

export function Skills() {
  return (
    <section
      id="keahlian"
      className="relative scroll-mt-24 border-y border-slate-800/60 bg-slate-900/30 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
              Kemampuan
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
              Keahlian &amp; Perangkat
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Kombinasi keterampilan frontend dan backend yang saya pelajari
              melalui praktikum, proyek tim, dan eksplorasi mandiri.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, groupIndex) => {
            const Icon = groupIcon[group.icon as keyof typeof groupIcon];
            return (
              <Reveal key={group.title} delay={groupIndex * 0.08}>
                <Card className="border-slate-800 bg-slate-900/60 text-slate-100 ring-slate-800">
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-md border border-sky-500/20 bg-sky-500/10">
                        <Icon className="h-4 w-4 text-sky-400" />
                      </span>
                      <CardTitle className="text-base">{group.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {group.items.map((skill, i) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-300">{skill.name}</span>
                          <span className="font-mono text-xs text-slate-500">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{
                              duration: 0.9,
                              delay: 0.25 + i * 0.08,
                              ease: "easeOut",
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10">
            <Separator className="mb-6 bg-slate-800" />
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Sparkles className="h-4 w-4 text-sky-400" />
              <span>Teknologi yang sering saya pakai</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <Tooltip key={tool}>
                  <TooltipTrigger asChild>
                    <Badge
                      variant="outline"
                      className="cursor-default border-slate-700 bg-slate-900/60 px-3 py-1 text-slate-300 transition-colors hover:border-sky-500/50 hover:text-sky-300"
                    >
                      {tool}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{tool}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
