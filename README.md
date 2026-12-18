# Teliksandi Theme (`teliksandi_theme`) v2.0.4

**[English](#english) | [Bahasa Indonesia](#bahasa-indonesia) | [Français](#français)**

---

## English

**Teliksandi Theme** is a non-destructive **Dual-Surface EPM plugin** for **EPrints 3.3.x**:
- **Frontend (Public Catalog):** Preserves the institutional **Deep Navy (`#071e3d` / `#0b2e59`) + Gold (`#f5b800`)** identity and homepage layout while serving a **100% self-hosted `Plus Jakarta Sans` WOFF2 font** (zero external Google Fonts requests).
- **Backend (`/cgi/users/*` & `?ts_ws=1` for Admin, Editors/Reviewers, and Depositors):** Transforms the workspace into a consistent **Hybrid App-Shell Dashboard** featuring:
  - Collapsible **Deep Navy Sidebar** (`258px` expanded ↔ `72px` slim icon-rail with persistent state & mobile drawer), consistent fixed-order workspace navigation across all screens, and server-synced user role metadata,
  - **100% bundled inline SVG vector icons** replacing legacy 2005 EPrints action PNGs non-destructively,
  - **Admin Tools Card Grid** (`dl.ep_action_list` turned into responsive cards with contextual icons),
  - Semantic status pills, semantic Approve/Return/Delete action buttons, and **bidirectional resizable textareas** (`resize: both`) for Abstract and longtext fields.

### Installation & Uninstall
- **EPrints Bazaar UI:** Upload `dist/teliksandi_theme-2.0.4.epm` via **Admin → System Tools → EPrints Bazaar** (or install from Bazaar), click **Enable**, and regenerate static pages (`generate_static <archive_id>`).
- **1-Click Revert:** Click **Disable** / **Uninstall** in **EPrints Bazaar** and run `generate_static <archive_id>`. Original `default.xml`, `homepage.xml`, and `custom.css` remain untouched.

Developed by **Aris Kurniawan** — UPT Perpustakaan Universitas Jenderal Soedirman (UNSOED), Indonesia.

---

## Bahasa Indonesia

**Teliksandi Theme** adalah plugin tema **EPM non-destruktif** untuk **EPrints 3.3.x** dengan arsitektur **2 Sisi (Frontend & Backend)**:
- **Frontend (Halaman Publik):** Mempertahankan warna khas UNSOED (**Deep Navy `#071e3d` / `#0b2e59` + Emas `#f5b800`**) dan penempatan banner + kotak pencarian melayang, lengkap dengan **font `Plus Jakarta Sans` WOFF2 lokal** di dalam plugin (0 panggilan font online).
- **Backend (`/cgi/users/*` & `?ts_ws=1` untuk Admin, Editor/Reviewer, dan Mahasiswa Unggah Mandiri):** Mengubah ruang kerja setelah login menjadi **Modern App-Shell Dashboard**:
  - **Sidebar Hybrid Deep Navy UNSOED** yang konsisten di seluruh halaman workspace (termasuk saat membuka Statistik IRStats2 & Subject Map), bisa diciutkan (*collapse*) menjadi bilah ikon ramping `72px`, serta menampilkan peran user yang konsisten,
  - **Ikon SVG vektor modern 100% lokal** di dalam plugin untuk menggantikan ikon jadul EPrints 2005 pada tabel *Manage Deposits / Review Buffer*, sidebar, alert, dan kartu menu,
  - **Grid Kartu Admin Tools** (`Config Tools`, `System Tools`, `Bazaar`) yang rapi dan mudah dipindai,
  - Lencana status *pill*, tombol aksi semantik, dan kolom **textarea Abstrak/isi panjang yang bisa ditarik lebar/tingginya secara dinamis** (`resize: both`) tanpa menimpa template inti (`default.xml`, `homepage.xml`, `custom.css`).

### Cara Pasang & Undo
- **Pasang:** Unggah `dist/teliksandi_theme-2.0.4.epm` atau instal lewat **Admin → System Tools → EPrints Bazaar**, klik **Enable**, lalu jalankan `generate_static <archive_id>`.
- **Undo / Batal:** Klik **Disable** atau **Uninstall** di **EPrints Bazaar**, lalu jalankan `generate_static <archive_id>`.

Dikembangkan oleh **Aris Kurniawan** — UPT Perpustakaan Universitas Jenderal Soedirman (UNSOED), Indonesia.

---

## Français

**Teliksandi Theme** est un module **EPM non destructif** à **double interface** pour **EPrints 3.3.x** :
- **Portail public :** Préserve l'identité bleu marine (`#071e3d` / `#0b2e59`) et or (`#f5b800`) tout en embarquant la police **Plus Jakarta Sans WOFF2 en local** (aucune requête externe).
- **Espace de travail (`/cgi/users/*` et `?ts_ws=1`) :** Transforme l'interface post-connexion en tableau de bord moderne et cohérent doté d'une **barre latérale rétractable** (`258px` ↔ `72px`), d'une grille de cartes pour les outils d'administration et d'icônes vectorielles **SVG intégrées** (100 % réversible via **EPrints Bazaar**).

Développé par **Aris Kurniawan** — UPT Perpustakaan Universitas Jenderal Soedirman (UNSOED), Indonésie.
