"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Reveal } from "@/components/aceternity/Reveal";
import { profile } from "@/lib/data";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: `@${profile.githubHandle}`,
    href: profile.github,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "/in/anwarib17",
    href: profile.linkedin,
  },
  {
    icon: MapPin,
    label: "Lokasi",
    value: profile.location,
    href: null,
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSent(false), 4000);
  }

  return (
    <section
      id="kontak"
      className="relative scroll-mt-24 border-t border-slate-800/60 bg-slate-900/30 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div>
              <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
                Kontak
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">
                Mari membangun sesuatu bersama.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                Punya ide proyek, tugas kolaborasi, atau sekadar ingin berdiskusi
                soal pengembangan web? Kirim pesan dan saya akan membalas
                secepatnya.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {channels.map((channel) => {
                  const content = (
                    <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-colors hover:border-sky-500/40">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-sky-500/20 bg-sky-500/10">
                        <channel.icon className="h-4 w-4 text-sky-400" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs tracking-wide text-slate-500 uppercase">
                          {channel.label}
                        </p>
                        <p className="truncate text-sm text-slate-200">
                          {channel.value}
                        </p>
                      </div>
                    </div>
                  );

                  return channel.href ? (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={channel.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="border-slate-800 bg-slate-950/70 text-slate-100 ring-slate-800">
              <CardHeader>
                <CardTitle className="text-lg">Kirim Pesan</CardTitle>
                <CardDescription className="text-sm text-slate-400">
                  Formulir ini hanya demo antarmuka; isian tidak dikirim ke server.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="name"
                        className="text-xs font-medium text-slate-400"
                      >
                        Nama
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="Nama lengkap"
                        className="border-slate-700 bg-slate-900/60 text-slate-100 placeholder:text-slate-600"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="email"
                        className="text-xs font-medium text-slate-400"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="nama@email.com"
                        className="border-slate-700 bg-slate-900/60 text-slate-100 placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="subject"
                      className="text-xs font-medium text-slate-400"
                    >
                      Subjek
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      required
                      placeholder="Kolaborasi proyek website"
                      className="border-slate-700 bg-slate-900/60 text-slate-100 placeholder:text-slate-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="text-xs font-medium text-slate-400"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Ceritakan singkat kebutuhan Anda..."
                      className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900/60 px-2.5 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-sky-500 font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    {sent ? (
                      <>
                        <CheckCircle2 className="mr-1.5 h-4 w-4" />
                        Pesan terkirim
                      </>
                    ) : (
                      <>
                        <Send className="mr-1.5 h-4 w-4" />
                        Kirim Pesan
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
