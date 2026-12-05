# anwar.dev — Portofolio Pribadi (Tugas Modul 9)

Website portofolio pribadi bertema gelap yang dibangun untuk **Tugas Modul 9: Eksplorasi Library Desain & UI Modern di Next.js 16** pada Praktikum Pemrograman Web 2026.

Proyek ini menggabungkan komponen fungsional **shadcn/ui** dengan efek visual ala **Aceternity UI** / **Magic UI**, dianimasikan memakai **Motion**, dan diperkaya ikon **Lucide React**.

## Tumpukan Teknologi

| Kategori | Library |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 |
| Komponen UI | shadcn/ui (`button`, `card`, `badge`, `input`, `separator`, `tooltip`, `avatar`) |
| Animasi | Motion (`motion/react`) |
| Ikon | Lucide React + SVG brand lokal |
| Font | Geist & Geist Mono |

## Struktur Proyek

```
src/
├── app/
│   ├── globals.css               # Token tema shadcn/ui, Tailwind v4, keyframes meteor
│   ├── layout.tsx                # Root layout: mode gelap, metadata SEO, TooltipProvider
│   └── page.tsx                  # Komposisi seluruh section
├── components/
│   ├── aceternity/
│   │   ├── GridBackground.tsx    # Latar grid halus dengan mask radial
│   │   ├── Meteors.tsx           # Efek meteor jatuh (PRNG deterministik)
│   │   ├── Reveal.tsx            # Animasi masuk berbasis Motion
│   │   └── Spotlight.tsx         # Sorotan cahaya SVG + feGaussianBlur
│   ├── icons/
│   │   └── BrandIcons.tsx        # Ikon GitHub & LinkedIn (SVG lokal)
│   ├── sections/
│   │   ├── Navbar.tsx            # Navbar sticky + progress bar scroll
│   │   ├── Hero.tsx              # Hero: spotlight, meteor, statistik
│   │   ├── About.tsx             # Tentang saya & prinsip kerja
│   │   ├── Projects.tsx          # Grid proyek dengan hover Motion
│   │   ├── Skills.tsx            # Bar keahlian beranimasi + tech stack
│   │   ├── Journey.tsx           # Timeline pendidikan & pengalaman
│   │   ├── Contact.tsx           # Kanal kontak + form demo
│   │   └── Footer.tsx
│   └── ui/                       # Komponen hasil generate shadcn/ui
└── lib/
    ├── data.ts                   # Seluruh konten terpusat (mudah diedit)
    └── utils.ts                  # Helper cn()
```

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build produksi
npm run start   # jalankan hasil build
npm run lint    # ESLint
```

## Fitur Tampilan

- **Scroll progress bar** gradien di bagian paling atas.
- **Spotlight Hero** — sorotan cahaya SVG dengan Gaussian blur.
- **Meteor effect** — animasi meteor jatuh dengan posisi deterministik (aman dari hydration mismatch).
- **Grid background** — grid halus dengan mask radial.
- **Tipografi gradasi** — judul hero memakai `bg-clip-text`.
- **Kartu proyek interaktif** — glow per-warna, lift saat hover, badge teknologi.
- **Bar keahlian beranimasi** — tumbuh dari 0% saat halaman dimuat.
- **Timeline perjalanan** — garis gradien dengan titik beranimasi.
- **Form kontak** — validasi HTML5 dengan umpan balik status (demo antarmuka).
- **Responsif** — diuji pada lebar 480px, 768px, dan 1440px.
- **Aksesibilitas** — `aria-hidden` pada elemen dekoratif, `aria-label` pada tombol ikon, dan dukungan `prefers-reduced-motion`.

## Kustomisasi Konten

Seluruh teks, proyek, keahlian, dan data kontak berada di satu tempat: **`src/lib/data.ts`**. Ubah file tersebut untuk menyesuaikan isi portofolio tanpa menyentuh komponen.

## Catatan Teknis

Beberapa penyesuaian dilakukan agar sesuai dengan versi terbaru dependensi:

1. **`import { cn } from "cn"`** — shadcn/ui versi baru memakai paket resmi `cn` (pengganti `clsx` + `tailwind-merge`). `src/lib/utils.ts` hanya me-re-export.
2. **Komponen Card memakai `ring-1`**, bukan `border`, sehingga efek hover ditulis `hover:ring-*`.
3. **`new Date()` dihapus** dari Footer — Next.js 16 menolak nilai tidak stabil saat prerender; tahun rilis dijadikan konstanta di `data.ts`.
4. **Ikon brand tidak lagi ada di `lucide-react` v1**, sehingga ikon GitHub dan LinkedIn dibuat sebagai komponen SVG lokal.
5. **`whileInView` diganti `animate`** pada animasi masuk, agar konten tidak tertinggal tak terlihat ketika pengguna membuka tautan anchor langsung.

## Kredit

Dibuat oleh **Anwar Ibrahim** untuk Praktikum Pemrograman Web 2026 — Modul 9.
