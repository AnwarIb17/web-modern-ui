"use client";

import {
  ArrowUpRight,
  ChartNoAxesColumn,
  CloudSun,
  Cpu,
  GraduationCap,
  Layers,
  Store,
} from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Reveal } from "@/components/aceternity/Reveal";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap = {
  layers: Layers,
  cpu: Cpu,
  store: Store,
  graduation: GraduationCap,
  cloud: CloudSun,
  chart: ChartNoAxesColumn,
} as const;

const accentMap: Record<
  string,
  { iconBg: string; iconText: string; hoverRing: string; glow: string }
> = {
  sky: {
    iconBg: "bg-sky-500/10 border-sky-500/20",
    iconText: "text-sky-400",
    hoverRing: "hover:ring-sky-500/50",
    glow: "from-sky-500/10",
  },
  emerald: {
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    iconText: "text-emerald-400",
    hoverRing: "hover:ring-emerald-500/50",
    glow: "from-emerald-500/10",
  },
  violet: {
    iconBg: "bg-violet-500/10 border-violet-500/20",
    iconText: "text-violet-400",
    hoverRing: "hover:ring-violet-500/50",
    glow: "from-violet-500/10",
  },
  cyan: {
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    iconText: "text-cyan-400",
    hoverRing: "hover:ring-cyan-500/50",
    glow: "from-cyan-500/10",
  },
  amber: {
    iconBg: "bg-amber-500/10 border-amber-500/20",
    iconText: "text-amber-400",
    hoverRing: "hover:ring-amber-500/50",
    glow: "from-amber-500/10",
  },
  rose: {
    iconBg: "bg-rose-500/10 border-rose-500/20",
    iconText: "text-rose-400",
    hoverRing: "hover:ring-rose-500/50",
    glow: "from-rose-500/10",
  },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = iconMap[project.icon];
  const accent = accentMap[project.accent] ?? accentMap.sky;

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        <Card
          className={cn(
            "group relative flex h-full flex-col justify-between overflow-hidden bg-slate-900/70 text-slate-100 ring-slate-800 transition-all duration-300",
            accent.hoverRing,
          )}
        >
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 bg-gradient-to-b to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
              accent.glow,
            )}
          />

          <CardHeader className="relative">
            <div className="mb-3 flex items-start justify-between">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg border",
                  accent.iconBg,
                )}
              >
                <Icon className={cn("h-5 w-5", accent.iconText)} />
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-300" />
            </div>
            <CardTitle className="text-lg">{project.title}</CardTitle>
            <CardDescription className="text-sm leading-relaxed text-slate-400">
              {project.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="relative">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="border-slate-700 text-xs text-slate-300"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="relative border-slate-800 bg-slate-900/40">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                "flex w-full items-center justify-between rounded-md px-1 py-1 text-sm font-medium transition-colors",
                accent.iconText,
                "hover:opacity-80",
              )}
            >
              <span>Lihat Repositori</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </CardFooter>
        </Card>
      </motion.div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="proyek" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
                Portofolio
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
                Proyek Unggulan
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Kumpulan proyek yang saya kerjakan selama kuliah dan proyek
              mandiri. Arahkan kursor ke kartu untuk melihat efek Motion.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
