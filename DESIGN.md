---
name: "DB-Sync Desktop Design System"
description: "Sistem desain antarmuka desktop utilitas (Operate mode) dengan dukungan tema Dark, Light, dan System."
colors:
  primary-dark: "#7887ff"
  primary-dark-hover: "#91a0ff"
  primary-light: "#2563eb"
  primary-light-hover: "#1d4ed8"
  bg-deep: "#0d0f13"
  bg-dark: "#111318"
  bg-card: "#171a20"
  bg-input: "#101217"
  border-dark: "#2a2f39"
  text-main-dark: "#edf0f7"
  text-muted-dark: "#9aa3b3"
  text-dim-dark: "#8490a3"
  light-deep: "#f4f6fa"
  light-navbar: "#e9eef6"
  light-card: "#ffffff"
  light-border: "#d8e0eb"
  light-text-main: "#0f172a"
  light-text-muted: "#475569"
  light-text-dim: "#64748b"
  emerald-dark: "#55d6a0"
  emerald-light: "#047857"
  cyan-dark: "#55c5dc"
  cyan-light: "#0e7490"
  amber-dark: "#f0b85b"
  amber-light: "#b45309"
  rose-dark: "#f2788a"
  rose-light: "#be123c"
typography:
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, 'Cascadia Mono', monospace"
    fontSize: "12px"
    fontWeight: 500
    fontFeature: "tnum"
  title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  sm: "5px"
  md: "7px"
  lg: "9px"
  xl: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "20px"
components:
  button-primary:
    backgroundColor: "{colors.primary-dark}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    height: "30px"
    padding: "0 10px"
  button-secondary:
    backgroundColor: "#242933"
    textColor: "{colors.text-main-dark}"
    rounded: "{rounded.sm}"
    height: "30px"
    padding: "0 10px"
  input-default:
    backgroundColor: "{colors.bg-input}"
    textColor: "{colors.text-main-dark}"
    rounded: "{rounded.sm}"
    height: "30px"
    padding: "6px 8px"
  card-panel:
    backgroundColor: "{colors.bg-card}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: DB-Sync Desktop Client

## Overview
**Creative North Star: "The Precision Instrument"**

Sistem desain ini dirancang untuk aplikasi desktop utilitas (*Operate mode*) yang mengutamakan keterbacaan cepat, kepadatan informasi yang terkendali, dan keandalan visual pada sesi kerja panjang. Antarmuka tidak menggunakan dekorasi pemasaran, *gradient text*, atau animasi yang mengganggu fokus kerja.

Seluruh permukaan mendukung peralihan tema **Dark**, **Light**, dan **System** secara instan melalui atribut `<html data-theme="dark|light">` dengan persistensi `localStorage` (`db_sync_theme`).

**Key Characteristics:**
- **Zero-network typography:** Font sistem lokal tanpa ketergantungan CDN eksternal.
- **Controlled density:** Tinggi kontrol seragam `30px` (`--control-height`) agar baris toolbar dan form tetap sejajar.
- **Dual-theme parity:** Kontras WCAG AA terjaga pada permukaan gelap (`#0d0f13`) maupun terang (`#f4f6fa`).
- **Consistent iconography:** Seluruh ikon menggunakan `lucide-vue-next` dengan ketebalan garis seragam.

---

## Colors
Palet dibangun di atas permukaan netral bertingkat dengan satu warna aksen utama untuk aksi primer, fokus, dan seleksi aktif, ditambah empat warna semantik status yang diredam pada mode terang agar tidak menyilaukan.

### Primary
- **Electric Indigo (Dark)** (`#7887ff`, hover `#91a0ff`): Aksi utama, fokus ring, dan item terpilih pada mode gelap.
- **Cobalt Blue (Light)** (`#2563eb`, hover `#1d4ed8`): Aksi utama, fokus ring, dan item terpilih pada mode terang.

### Neutral (Dark Mode — Default)
- **Obsidian Canvas** (`#0d0f13`): Latar belakang utama aplikasi (`--bg-deep`).
- **Charcoal Shell** (`#111318`): Latar modal dan navbar (`--bg-dark`).
- **Slate Card** (`#171a20`): Permukaan panel dan kartu (`--bg-card`).
- **Graphite Input** (`#101217`): Latar input, select, dan kontainer scroll (`--bg-input`).
- **Steel Border** (`#2a2f39`, hover `#424b5c`): Garis pemisah tipis antarkomponen.
- **Cloud Text** (`#edf0f7`), **Mist Muted** (`#9aa3b3`), **Ash Dim** (`#8490a3`): Hirarki teks dengan kontras terjaga.

### Neutral (Light Mode — `data-theme="light"`)
- **Cool Alabaster** (`#f4f6fa`): Latar belakang utama aplikasi.
- **Soft Slate Header** (`#e9eef6`, border `#cdd6e4`): Latar navbar agar terpisah jelas dari area konten tanpa terasa menyilaukan.
- **Pure Panel** (`#ffffff`) & **Subtle Well** (`#f8fafc`): Permukaan kartu, kontainer tabel, dan input.
- **Ink Slate** (`#0f172a`), **Slate Muted** (`#475569`), **Slate Dim** (`#64748b`): Hirarki teks mode terang.

### Semantic Status
- **Success / Synced:** `#55d6a0` (Dark) / `#047857` (Light)
- **Info / Active Process:** `#55c5dc` (Dark) / `#0e7490` (Light)
- **Warning / Fresh Mode:** `#f0b85b` (Dark) / `#b45309` (Light)
- **Error / Destructive:** `#f2788a` (Dark) / `#be123c` (Light)

**The Restraint Rule.** Warna semantik hanya digunakan untuk status koneksi, log level, hasil metrik, dan aksi destruktif — jangan pernah dipakai sebagai dekorasi latar pasif.

---

## Typography
**Body Font:** `system-ui, -apple-system, 'Segoe UI', sans-serif` (ukuran dasar `13px`).  
**Monospace Font:** `'JetBrains Mono', ui-monospace, 'Cascadia Mono', monospace` dengan `font-variant-numeric: tabular-nums` untuk nama tabel, ID, timestamp, dan log.

### Hierarchy
- **Dialog / Section Title:** `14px`–`15px`, `font-weight: 600` (`#edf0f7` / `#0f172a`).
- **Navbar Brand:** `1.1rem`, `font-weight: 700`.
- **Body / Control Text:** `12px`–`13px`, `font-weight: 400`–`500`.
- **Compact Label / Meta:** `10px`–`11px`, `font-weight: 500`–`600`.

---

## Layout
Aplikasi menggunakan *viewport-locked desktop shell* (`100vh × 100vw`, `overflow: hidden`) dengan area tabel fleksibel (`flex: 1 1 0%`) agar panel kontrol sinkronisasi di bawah selalu terlihat.

- **Navbar:** Grid 4 kolom (`auto auto minmax(300px, 1fr) auto`), responsif beralih ke 2 baris di bawah `1050px` dan bertumpuk di bawah `620px`.
- **Control Height:** Seluruh tombol `.btn-sm`, input, `BaseSelect`, dan `.auto-sync-box` di toolbar mengunci tinggi `var(--control-height)` (`30px`) agar sejajar sempurna secara horizontal.
- **Short Viewport Fallback:** Pada `@media (max-height: 620px)`, `.dashboard-body` membuka scroll vertikal agar kontrol tidak terpotong.

---

## Elevation & Depth
Kedalaman dicapai melalui lapisan warna permukaan (*tonal layering*) dan border `1px`, bukan bayangan tebal:
- **Cards & Panels (`.glass-panel`):** Border `1px solid var(--border-color)` + `box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18)` (Dark) / `rgba(15, 23, 42, 0.06)` (Light).
- **Modals & Popovers:** `box-shadow: 0 24px 80px rgba(0, 0, 0, 0.55)` dengan backdrop `rgba(5, 8, 14, 0.72)` dan `backdrop-filter: blur(4px)`.
- **Dropdown (`BaseSelect`):** Di-render via `<Teleport to="body">` (`z-index: 9999`) agar tidak pernah terpotong oleh `overflow: hidden` milik parent.

---

## Shapes
- **Small Controls (Buttons, Inputs, Select):** `border-radius: 5px` (`--radius-sm`).
- **Medium Containers (Tabs, Option Boxes):** `border-radius: 7px` (`--radius-md`).
- **Cards & Panels:** `border-radius: 9px` (`--radius-lg`).
- **Modals:** `border-radius: 12px`.
- **Status Pills & Badges:** `rounded-full` (`9999px`).

---

## Components

### Buttons (`.btn`)
- **Primary (`.btn-primary`):** Latar `--primary`, teks `#ffffff`, `font-weight: 600`.
- **Secondary (`.btn-secondary`):** Latar netral sekunder (`#242933` Dark / `#f1f5f9` Light, `#ffffff` di dalam navbar Light).
- **Danger (`.btn-danger`):** Latar merah transparan dengan teks `#f2788a` (Dark) / `#b91c1c` (Light).
- **Icon-Only (Theme Toggle):** `w-[var(--control-height)] !px-0` (`30px × 30px`) dengan ikon `16px` dan `aria-label`.
- **States:** `hover` (`opacity: 0.9`), `disabled` (`opacity: 0.5; cursor: not-allowed`), `focus-visible` (`ring-2` warna `--primary`).

### Select (`BaseSelect.vue`)
- Trigger `role="combobox"` dengan navigasi keyboard lengkap (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- Saat disematkan di dalam container berbingkai seperti `.auto-sync-box`, gunakan `trigger-class` tanpa border (`!border-0 !bg-transparent`) agar tidak terjadi *double border*.

### Modals & Dialogs
- Seluruh modal wajib memiliki `role="dialog"` atau `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby`/`aria-label`, tombol tutup `type="button"`, dan dukungan `Escape` (`@keydown.esc`).

### Scrollbars & Motion
- Scrollbar custom `7px × 7px` mengikuti tema (`#101217`/`#343b48` di Dark; `#f1f5f9`/`#cbd5e1` di Light).
- Animasi berulang (`spin`, `pulse-dot`, `animate-spin`) otomatis dinonaktifkan saat `@media (prefers-reduced-motion: reduce)` aktif.

---

## Do's and Don'ts

### Do
- Gunakan variabel CSS `:root` dan override `:root[data-theme="light"]` di `theme-light.css` untuk setiap warna permukaan baru.
- Gunakan `lucide-vue-next` untuk seluruh ikon dan tambahkan `aria-hidden="true"` pada ikon dekoratif di dalam tombol berlabel.
- Pastikan setiap `<button>` non-submit memiliki `type="button"` dan setiap `<label>` terhubung ke `<input>` lewat `for`/`id`.

### Don't
- Jangan menambahkan *eyebrow kicker* di atas heading modal atau menggunakan karakter Unicode (`✓`, `✕`, `!`, `×`) sebagai pengganti ikon UI.
- Jangan memuat font eksternal dari CDN pada aplikasi desktop offline-first.
- Jangan menumpuk `@keyframes` duplikat atau menulis warna hex gelap *hard-coded* tanpa pasangan `:root[data-theme="light"]`.
