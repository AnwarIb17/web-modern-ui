import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anwar Ibrahim — Full-Stack Web Developer",
  description:
    "Portofolio Anwar Ibrahim, mahasiswa Informatika yang membangun aplikasi web modern dengan Next.js, React, dan MySQL.",
  keywords: [
    "Anwar Ibrahim",
    "portofolio",
    "web developer",
    "Next.js",
    "React",
    "Tailwind CSS",
  ],
  authors: [{ name: "Anwar Ibrahim" }],
  openGraph: {
    title: "Anwar Ibrahim — Full-Stack Web Developer",
    description:
      "Portofolio proyek web modern: Next.js 16, shadcn/ui, Motion, dan Lucide React.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-950">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
