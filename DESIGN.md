---
version: 2.0
name: DB-Sync-PMA Supabase Design System
description: >
  Sistem desain DB-Sync-PMA yang diadaptasi dari DESIGN-supabase.md — platform database
  dengan palet netral near-black dan putih bersih, hairline border halus, minimal chrome,
  serta aksen utama biru-indigo (#272a43 di mode terang, #737be6 di mode gelap) selaras dengan ikon aplikasi (#272a43 / #aab0ff).
source: /home/lenovo/www/DESIGN_MD/DESIGN-supabase.md
---

# DESIGN.md — DB-Sync-PMA (Supabase Database Theme)

## 1. Filosofi Visual

- **Quietly technical:** Chrome netral dan tenang agar daftar tabel, status koneksi, progres sinkronisasi, dan output log menjadi fokus utama.
- **Biru-indigo `#272a43` / `#aab0ff` sebagai aksen utama:** Menggunakan `#737be6` (mode gelap) dan `#272a43` (mode terang) selaras dengan ikon aplikasi (`#272a43` rounded square + `#aab0ff` database stroke).
- **Hairline over shadow:** Pemisahan panel menggunakan border tipis 1px yang rapi (`--border-color`), bukan bayangan berat atau efek glow neon.
- **Tipografi fungsional:** `Inter` / system sans untuk UI dan `JetBrains Mono` dengan `tabular-nums` untuk nama tabel, ukuran data, durasi, baris, dan log konsol.

---

## 2. Token Warna (CSS Custom Properties)

Seluruh komponen dan styling wajib merujuk ke token CSS berikut (tidak menanam nilai hex langsung di komponen Vue).

### A. Dark Mode (Default)

Selector: `:root`

| Token | Nilai | Peran |
| :--- | :--- | :--- |
| `--bg-deep` | `#121212` | Kanvas utama aplikasi / desktop shell |
| `--bg-dark` | `#171717` | Chrome sekunder (navbar, status bar, modal frame) |
| `--bg-card` | `#1c1c1c` | Panel, kartu, dialog, toast (Supabase `canvas-night`) |
| `--bg-card-hover` | `#232323` | Hover kartu, baris tabel aktif, surface elevated |
| `--bg-input` | `#151515` | Input, select, container daftar tabel |
| `--bg-console` | `#0d0d0d` | Output live log console |
| `--bg-surface-strong` | `#2a2a2a` | Track tab, badge netral, divider kuat |
| `--border-color` | `#2b2b2b` | Hairline border standar |
| `--border-color-hover` | `#3a3a3a` | Border saat hover |
| `--border-strong` | `#4d4d4d` | Border aktif / focus netral |
| `--text-main` | `#ededed` | Teks utama dan heading |
| `--text-body` | `#c8c8c8` | Teks isi sekunder / log info |
| `--text-muted` | `#9a9a9a` | Label, subtitle, metadata (Supabase `ink-mute-2`) |
| `--text-dim` | `#707070` | Placeholder, timestamp, caption redup (Supabase `ink-mute`) |
| `--primary` | `#737be6` | CTA utama mode gelap (selaras dengan `#aab0ff`) |
| `--primary-hover` | `#8a92f5` | Hover / pressed CTA mode gelap |
| `--on-primary` | `#ffffff` | Teks/ikon putih di atas tombol primary |
| `--primary-light` | `rgba(170, 176, 255, 0.14)` | Highlight seleksi / elemen aktif |
| `--primary-ring` | `rgba(170, 176, 255, 0.34)` | Focus ring aksesibilitas |
| `--accent-cyan` | `#38bdf8` | Indikator sync aktif / info teknis (terpisah dari emerald) |
| `--accent-emerald` | `#34d399` | Status terhubung / selesai |
| `--accent-amber` | `#fbbf24` | Peringatan / mode overwrite / busy |
| `--accent-sunset` | `#fb923c` | Penekanan proses aktif / status sibuk |
| `--accent-rose` | `#f87171` | Error / gagal / aksi destruktif |

### B. Light Mode

Selector: `:root[data-theme="light"]`

| Token | Nilai | Peran |
| :--- | :--- | :--- |
| `--bg-deep` | `#f4f6f9` | Kanvas utama aplikasi (cool slate neutral) |
| `--bg-dark` | `#ffffff` | Chrome sekunder (navbar, modal frame) |
| `--bg-card` | `#ffffff` | Panel, kartu, dialog, toast |
| `--bg-card-hover` | `#eef2f6` | Hover kartu, baris tabel aktif |
| `--bg-input` | `#ffffff` | Input, select |
| `--bg-surface-strong` | `#e2e8f0` | Track tab, badge netral |
| `--bg-console` | `#141414` | Output terminal log (tetap gelap agar kontras tinggi) |
| `--border-color` | `#d6dce5` | Hairline border standar |
| `--border-color-hover` | `#b6c2d1` | Border saat hover |
| `--border-strong` | `#8594a8` | Border kuat |
| `--text-main` | `#0f172a` | Teks utama dan heading |
| `--text-body` | `#273449` | Teks isi |
| `--text-muted` | `#4b5b73` | Label, subtitle, metadata |
| `--text-dim` | `#68778e` | Placeholder, timestamp |
| `--primary` | `#272a43` | CTA utama mode terang (biru-indigo gelap dari ikon aplikasi) |
| `--primary-hover` | `#343959` | Hover / pressed CTA mode terang |
| `--on-primary` | `#ffffff` | Teks/ikon putih di atas tombol primary mode terang |
| `--primary-light` | `rgba(39, 42, 67, 0.10)` | Highlight pilihan aktif / seleksi |
| `--primary-ring` | `rgba(39, 42, 67, 0.28)` | Focus ring aksesibilitas |
| `--accent-cyan` | `#0284c7` | Aksen info / status sedang sync (terpisah dari emerald) |
| `--accent-emerald` | `#047857` | Status terhubung / selesai |
| `--accent-amber` | `#b45309` | Peringatan / mode overwrite / busy |
| `--accent-sunset` | `#c2410c` | Penekanan khusus / alert tinggi |
| `--accent-rose` | `#dc2626` | Error / gagal / aksi destruktif |

### C. Aturan Status Semantik

- **Connected / Completed:** `--accent-emerald` dengan latar tipis 10–14% dan border 28–35%.
- **Syncing / Info / Active:** `--accent-cyan` dengan spinner atau indikator dot.
- **Warning / Overwrite / Busy:** `--accent-amber`.
- **Error / Disconnected / Destructive:** `--accent-rose`.
- **Log Console:** Selalu menggunakan latar gelap (`--bg-console`) pada kedua tema agar pesan log panjang nyaman dibaca.

---

## 3. Tipografi & Dimensi

- **UI Font:** `Inter, system-ui, -apple-system, 'Segoe UI', sans-serif`
- **Mono Font:** `'JetBrains Mono', ui-monospace, 'Cascadia Mono', monospace`
- **Base Size:** `13px` (desktop compact density)
- **Tabular Numbers:** Wajib (`font-variant-numeric: tabular-nums`) pada metrik progres, durasi, jumlah baris, ukuran transfer, dan timestamp log.
- **Control Height:** `30px` (`--control-height`).
- **Border Radius:**
  - `--radius-sm`: `6px` (tombol, input, select, checkbox card — sesuai Supabase `rounded.sm`)
  - `--radius-md`: `8px` (kartu stat, tab group, banner aktif — sesuai Supabase `rounded.md`)
  - `--radius-lg`: `12px` (panel utama, modal dialog — sesuai Supabase `rounded.lg`)
  - `9999px`: hanya untuk status pill dan indicator dot.

---

## 4. Aturan Komponen

1. **Reuse First:** Gunakan ulang seluruh komponen yang ada (`Navbar`, `TableConfig`, `TableItemCard`, `SyncControl`, `SyncStatsGrid`, `SyncTableStatesCard`, `LogConsole`, `BaseSelect`, `ActionDialogModal`, `ConsoleModal`, `SyncTableStatusSidebar`, `ToastNotificationStack`).
2. **Primary vs Secondary Actions:**
   - Aksi utama menggunakan `.btn-primary` (latar `#3ecf8e`, teks `#171717`).
   - Aksi sekunder menggunakan `.btn-secondary` (surface netral + hairline border) atau `.btn-ghost`.
   - Aksi destruktif menggunakan `.btn-danger`.
3. **Cards & Borders:** Surface datar dengan border 1px `--border-color`; bayangan hanya untuk modal, dropdown portal, dan toast.
4. **Reduced Motion:** Hormati `prefers-reduced-motion: reduce`.

---

## 5. Komposisi Layout Desktop (Two-Pane Split Workspace)

Mengikuti pola aplikasi database desktop modern (seperti Supabase Studio / TablePlus):

- **Top Toolbar (`Navbar`):** Tinggi ringkas (`48px`), edge-to-edge dengan border bawah 1px `--border-color`, memuat brand, indikator status PMA/MySQL lokal, pemilihan profil aktif, tombol edit/buat profil, dan switch tema.
- **Main Split Workspace (`.workflow-grid`):**
  - **Left Pane — Table Explorer (`1fr`):** Mengambil seluruh ruang utama untuk pencarian tabel, aksi massal, manajemen template, dan grid kartu tabel yang scroll independen.
  - **Right Pane — Sync Inspector (`340px`, `border-left: 1px solid var(--border-color)`):** Panel kontrol vertikal yang selalu terlihat tanpa scroll horizontal:
    1. Aksi utama penuh (`Mulai Sinkronisasi` / `Hentikan Sinkronisasi`).
    2. Grid statistik ringkas (`SyncStatsGrid`) 2 kolom.
    3. Banner progres aktif + progress bar saat sinkronisasi berjalan.
    4. Konfigurasi sinkronisasi (Mode, Limit baris, Interval otomatisasi) tersusun vertikal.
    5. Tombol `Console Log` penuh dengan badge jumlah log + daftar state tabel (`SyncTableStatesCard`).
  - **Breakpoint sempit (`< 980px`):** Otomatis berubah menjadi tumpukan vertikal yang tetap dapat di-scroll dengan aman.
- **Bottom Status Bar:** Tinggi `24px`, font monospace `tabular-nums`, menampilkan status kesiapan dan informasi sinkronisasi.
- **No Nested Card-Soup:** Pisahkan pane dengan hairline border 1px langsung di permukaan utama; hindari menumpuk bayangan atau kotak berlebihan di dalam kotak.
