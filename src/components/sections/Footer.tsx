import { Mail, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { Separator } from "@/components/ui/separator";
import { profile } from "@/lib/data";

const socials = [
  { icon: GithubIcon, href: profile.github, label: "GitHub" },
  { icon: LinkedinIcon, href: profile.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-2 font-bold text-slate-100">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-sky-400 to-cyan-500 text-xs font-black text-slate-950">
                AI
              </span>
              anwar<span className="text-sky-400">.dev</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
              Portofolio {profile.name} — dibangun dengan Next.js 16, shadcn/ui,
              Motion, dan Lucide React.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer noopener"
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 transition-colors hover:border-sky-500/50 hover:text-sky-300"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href="#atas"
              aria-label="Kembali ke atas"
              className="ml-1 grid h-9 w-9 place-items-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 transition-colors hover:border-sky-500/50 hover:text-sky-300"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <Separator className="my-6 bg-slate-800/80" />

        <div className="flex flex-col gap-2 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.copyrightYear} {profile.name}. Hak cipta dilindungi.
          </p>
          <p>Tugas Modul 9 — Praktikum Pemrograman Web 2026</p>
        </div>
      </div>
    </footer>
  );
}
