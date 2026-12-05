"use client";

import { CheckCircle2, Heart, Lightbulb, Rocket } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Reveal } from "@/components/aceternity/Reveal";
import { profile } from "@/lib/data";

const values = [
  {
    icon: Lightbulb,
    title: "Sederhana itu sulit",
    description:
      "Saya berusaha membuat kode dan antarmuka sesederhana mungkin — mudah dibaca, mudah dirawat, dan tidak berlebihan.",
  },
  {
    icon: Heart,
    title: "Aksesibel untuk semua",
    description:
      "Kontras warna, label form, dan navigasi keyboard bukan tambahan belakangan, tapi bagian dari proses desain.",
  },
  {
    icon: Rocket,
    title: "Cepat sejak awal",
    description:
      "Server Components, optimasi gambar, dan bundel kecil saya anggap standar, bukan fitur tambahan.",
  },
];

const facts = [
  "Fokus pada ekosistem Next.js & React",
  "Terbiasa bekerja dengan MySQL dan Prisma",
  "Menyukai komponen berbasis Tailwind CSS",
  "Aktif mendokumentasikan proyek di GitHub",
];

export function About() {
  return (
    <section id="tentang" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal>
            <div>
              <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
                Tentang Saya
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
                Belajar dengan membangun, bukan sekadar menonton.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {profile.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Saya menikmati proses mengubah masalah nyata menjadi antarmuka
                yang jelas: mulai dari memetakan kebutuhan, merancang struktur
                data, sampai merapikan detail kecil seperti jarak, tipografi,
                dan transisi.
              </p>

              <Separator className="my-6 bg-slate-800" />

              <ul className="grid gap-2.5 sm:grid-cols-2">
                {facts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-start gap-2 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={0.08 + i * 0.07}>
                <Card className="border-slate-800 bg-slate-900/50 text-slate-100 ring-slate-800 transition-colors hover:ring-sky-500/40">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-sky-500/20 bg-sky-500/10">
                        <value.icon className="h-4 w-4 text-sky-400" />
                      </span>
                      <CardTitle className="text-base">{value.title}</CardTitle>
                    </div>
                    <CardDescription className="pt-1 text-sm leading-relaxed text-slate-400">
                      {value.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent />
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
