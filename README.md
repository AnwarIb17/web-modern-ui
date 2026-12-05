# DevPortfolio.ui — Modul 9 Praktikum Pemrograman Web

Website portofolio bertema gelap yang menggabungkan komponen fungsional **shadcn/ui** dengan efek visual ala **Aceternity UI**, dianimasikan dengan **Motion**, dan diperkaya ikon **Lucide React** di atas **Next.js 16**.

## Tumpukan Teknologi

| Kategori | Library |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 |
| Komponen UI | shadcn/ui (`button`, `card`, `badge`) |
| Animasi | Motion (`motion/react`) |
| Ikon | Lucide React |
| Font | Geist & Geist Mono |

## Struktur Penting

```
src/
├── app/
│   ├── globals.css        # Token tema shadcn/ui + Tailwind v4
│   ├── layout.tsx         # Root layout (mode gelap, metadata)
│   └── page.tsx           # Halaman utama portofolio
├── components/
│   ├── aceternity/
│   │   ├── AnimatedCard.tsx   # Kartu animasi hover (Motion)
│   │   └── Spotlight.tsx      # Sorotan cahaya SVG (Aceternity style)
│   └── ui/                # Komponen hasil generate shadcn/ui
│       ├── badge.tsx
│       ├── button.tsx
│       └── card.tsx
└── lib/
    └── utils.ts           # Helper cn() untuk merge class Tailwind
```

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run build   # build produksi
npm run start   # jalankan hasil build
npm run lint    # ESLint
```

## Fitur Tampilan

- **Spotlight Hero** — SVG ellipse dengan `feGaussianBlur` sebagai sorotan cahaya di bagian atas halaman.
- **Gradient Typography** — judul hero memakai `bg-clip-text` dengan gradasi putih → slate.
- **Navbar** — sticky dengan `backdrop-blur` dan tombol GitHub.
- **Grid Proyek** — tiga kartu responsif (`md:grid-cols-3`) berisi ikon, deskripsi, badge teknologi, dan tombol aksi.
- **Animasi Motion** — kartu muncul berurutan (`delay` berjenjang) dan terangkat saat di-hover.

## Menambah Komponen shadcn/ui Lain

```bash
npx shadcn@latest add input dialog dropdown-menu
```

## Kredit

Dibuat untuk **Modul 9: Eksplorasi Library Desain & UI Modern di Next.js 16** — Praktikum Pemrograman Web.
