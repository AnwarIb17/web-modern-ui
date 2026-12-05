export const profile = {
  name: "Anwar Ibrahim",
  initials: "AI",
  role: "Full-Stack Web Developer",
  headline: "Membangun antarmuka web yang cepat, aksesibel, dan enak dipakai.",
  summary:
    "Mahasiswa Informatika yang berfokus pada pengembangan aplikasi web modern. Terbiasa membangun aplikasi full-stack dengan Next.js, React, dan MySQL — mulai dari perancangan basis data, API, sampai antarmuka yang rapi dan responsif.",
  location: "Garut, Jawa Barat",
  email: "2406017@itg.ac.id",
  github: "https://github.com/AnwarIb17",
  githubHandle: "AnwarIb17",
  linkedin: "https://linkedin.com/in/anwarib17",
  availability: "Terbuka untuk magang & proyek freelance",
  // Ditulis sebagai konstanta agar aman saat prerender (Next.js 16 menolak new Date()).
  copyrightYear: 2026,
};

export const stats = [
  { label: "Proyek Selesai", value: "8+" },
  { label: "Modul Praktikum", value: "9" },
  { label: "Teknologi Dikuasai", value: "12+" },
  { label: "Tahun Belajar", value: "3" },
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  icon: "layers" | "cpu" | "store" | "graduation" | "cloud" | "chart";
  accent: string;
  featured?: boolean;
  link: string;
};

export const projects: Project[] = [
  {
    title: "Sistem Informasi Akademik",
    description:
      "Aplikasi pengelolaan data mahasiswa, jadwal kuliah, dan nilai dengan autentikasi serta proteksi rute. Dibangun memakai Next.js App Router dan MySQL.",
    stack: ["Next.js 16", "MySQL", "Auth", "Tailwind"],
    icon: "graduation",
    accent: "sky",
    featured: true,
    link: "https://github.com/AnwarIb17/praktikum-web2026",
  },
  {
    title: "Portal UMKM & Katalog Digital",
    description:
      "Etalase produk lokal yang responsif dengan pencarian, filter kategori, dan halaman detail produk. Fokus pada performa dan keterbacaan mobile.",
    stack: ["React", "shadcn/ui", "Motion"],
    icon: "store",
    accent: "emerald",
    featured: true,
    link: "https://github.com/AnwarIb17",
  },
  {
    title: "AI Code Review Assistant",
    description:
      "Alat bantu peninjauan pull request GitHub yang merangkum perubahan kode dan menyorot potensi bug menggunakan model bahasa modern.",
    stack: ["TypeScript", "Node.js", "REST API"],
    icon: "cpu",
    accent: "violet",
    featured: true,
    link: "https://github.com/AnwarIb17",
  },
  {
    title: "Dashboard Cuaca Interaktif",
    description:
      "Dashboard yang menampilkan prakiraan cuaca multi-kota dengan grafik suhu dan pencarian lokasi secara real-time.",
    stack: ["Next.js", "Chart.js", "OpenWeather"],
    icon: "cloud",
    accent: "cyan",
    link: "https://github.com/AnwarIb17",
  },
  {
    title: "Web Portofolio Kreatif",
    description:
      "Landing page portofolio dengan efek spotlight, tipografi gradasi, dan animasi scroll reveal menggunakan Motion.",
    stack: ["Next.js", "Aceternity UI", "Lucide"],
    icon: "layers",
    accent: "amber",
    link: "https://github.com/AnwarIb17",
  },
  {
    title: "Analitik Penjualan Sederhana",
    description:
      "Panel ringkasan penjualan dengan kartu statistik beranimasi, tabel transaksi, dan ekspor data ke CSV.",
    stack: ["React", "Tailwind", "CSV"],
    icon: "chart",
    accent: "rose",
    link: "https://github.com/AnwarIb17",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: "code",
    items: [
      { name: "HTML & CSS", level: 92 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 82 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    items: [
      { name: "Node.js", level: 78 },
      { name: "Next.js API", level: 80 },
      { name: "MySQL", level: 75 },
      { name: "Prisma", level: 68 },
    ],
  },
];

export const tools = [
  "TypeScript",
  "Next.js 16",
  "React 19",
  "Tailwind v4",
  "shadcn/ui",
  "Motion",
  "Lucide React",
  "MySQL",
  "Prisma",
  "Git",
  "Figma",
  "Vercel",
];

export const timeline = [
  {
    period: "2024 — Sekarang",
    title: "Mahasiswa Informatika",
    org: "Institut Teknologi Garut",
    description:
      "Mendalami rekayasa perangkat lunak, basis data, dan pemrograman web. Aktif mengerjakan praktikum serta proyek tim.",
  },
  {
    period: "2025",
    title: "Praktikum Pemrograman Web",
    org: "Laboratorium Web",
    description:
      "Menyelesaikan 9 modul praktikum mulai dari HTML/CSS dasar, JavaScript, framework Next.js, hingga integrasi MySQL dan library UI modern.",
  },
  {
    period: "2025 — Sekarang",
    title: "Freelance Web Developer",
    org: "Proyek Mandiri",
    description:
      "Membangun website profil usaha dan katalog produk untuk UMKM lokal dengan fokus tampilan mobile dan kecepatan akses.",
  },
];
