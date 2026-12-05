import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Code2, ExternalLink, FolderGit2, Layers, Cpu } from "lucide-react";

const projects = [
  {
    title: "Sistem Informasi Akademik",
    desc: "Aplikasi pengelolaan data mahasiswa dan jadwal kuliah berbasis Next.js 16 & MySQL.",
    tech: ["Next.js 16", "Prisma", "MySQL"],
    icon: Layers,
  },
  {
    title: "AI Code Review Assistant",
    desc: "Otomatisasi peninjauan pull request GitHub menggunakan model bahasa modern.",
    tech: ["TypeScript", "Tailwind", "API"],
    icon: Cpu,
  },
  {
    title: "Portal UMKM & Katalog Digital",
    desc: "Website etalase produk lokal responsif dengan desain antarmuka modern.",
    tech: ["shadcn/ui", "Motion", "Lucide"],
    icon: Code2,
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50 selection:bg-blue-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#38bdf8" />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-2 text-lg font-bold tracking-tight">
            <span>
              DevPortfolio<span className="text-sky-400">.ui</span>
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
          >
            <FolderGit2 className="mr-2 h-4 w-4" />
            GitHub Profil
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-5xl space-y-20 px-6 py-20">
        <section className="mx-auto max-w-2xl space-y-6 text-center">
          <h1 className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
            Membangun Antarmuka Web Modern &amp; Interaktif
          </h1>
          <p className="text-base leading-relaxed text-slate-400 md:text-lg">
            Eksplorasi kombinasi komponen aksesibel dari shadcn/ui dengan efek
            visual dan animasi halus ala Aceternity UI di atas kerangka kerja
            Next.js 16.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button className="bg-sky-500 font-semibold text-slate-950 hover:bg-sky-600">
              Lihat Karya Proyek
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
            >
              Hubungi Saya
            </Button>
          </div>
        </section>

        {/* Grid Proyek Unggulan */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-100">
              Proyek Unggulan
            </h2>
            <span className="text-xs text-slate-400">
              Hover kartu untuk melihat efek Motion
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {projects.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="flex h-full flex-col justify-between border-slate-800 bg-slate-900/70 text-slate-100 ring-slate-800 transition-colors hover:ring-sky-500/50">
                    <CardHeader>
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-sky-500/20 bg-sky-500/10">
                        <IconComponent className="h-5 w-5 text-sky-400" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-sm text-slate-400">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <Badge
                            key={t}
                            variant="outline"
                            className="border-slate-700 text-xs text-slate-300"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="border-slate-800 bg-slate-900/40">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-between text-sky-400 hover:bg-slate-800/60 hover:text-sky-300"
                      >
                        Detail Proyek
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
