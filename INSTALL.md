# Installation Guide — Teliksandi Theme (`teliksandi_theme` v2.0.5)

**[English](#english) | [Bahasa Indonesia](#bahasa-indonesia)**

> Replace `<ARCHIVE_ID>` with your EPrints repository ID (e.g., `myrepo`, `repositoryupt`, `digilib`), and adjust `/usr/share/eprints3` if your EPrints installation uses a different base path.

---

## English

### 1. Requirements & Architecture
- **EPrints 3.3.x** (tested on EPrints 3.3.16), Apache2 with `mod_perl2`.
- **100% Non-Destructive:** Does **not** overwrite your existing `default.xml`, `index.xpage`, or `custom.css`.
- **100% Self-Hosted Assets:** Bundles `Plus Jakarta Sans` WOFF2 font and inline vector SVG icons directly inside the EPM package (zero external Google Fonts or CDN requests).

### 2. Install via EPrints Bazaar
1. **From EPrints Bazaar (Online):**
   - Log in as **Admin** → go to **Admin → System Tools → EPrints Bazaar** → **Available** tab.
   - Search for **Teliksandi Theme** → click **Install** → click **Enable**.
2. **Or Manual Upload (`.epm` file from Releases / `dist/`):**
   - Download `teliksandi_theme-2.0.5.epm`.
   - Go to **Admin → System Tools → EPrints Bazaar**, upload the `.epm` file, click **Install**, then click **Enable**.

### 3. Regenerate Static Assets & Reload Apache
```bash
sudo -u eprints /usr/share/eprints3/bin/generate_static <ARCHIVE_ID>
sudo -u eprints /usr/share/eprints3/bin/epadmin reload <ARCHIVE_ID>
sudo systemctl restart apache2
```
Then press **`Ctrl + Shift + R`** (hard refresh) in your browser so static CSS/JS files are reloaded cleanly.

### 4. Customize Institutional Colors & Options (Optional)
Edit `archives/<ARCHIVE_ID>/cfg/cfg.d/z_teliksandi_theme.pl` to tailor the theme to your university or institution:
- **Color Palette:** `primary`, `primary_mid`, `primary_hover`, `primary_soft`, `accent`, `accent_hover`, `accent_soft`, `bg`, `surface`, `ink`, `muted`, `border`
- **Feature Toggles:**
  - `enabled => 1` (set to `0` to temporarily pause theme injection without uninstalling)
  - `disable_external_fonts => 1` (strips external Google Font `<link>` tags)
  - `enable_workspace_mode => 1` (App-Shell sidebar for `/cgi/users/*` and `?ts_ws=1`)
  - `add_subject_map_nav => 1` (automatically adds **Subject Map** to the sidebar if `teliksandi_subject_map` is installed)

After editing, run `epadmin reload <ARCHIVE_ID>` and `sudo systemctl restart apache2`.

### 5. Verify Installation
- Visit your public catalog (`https://<your-domain>/`) — institutional layout is preserved with self-hosted typography.
- Log in and visit `https://<your-domain>/cgi/users/home` on **desktop** (check collapsible sidebar `258px ↔ 72px`, SVG icons, Admin Tools card grid, resizable textareas) and on **smartphone** (`< 992px`, check **Menu** button and slide-over drawer with `×` close button).

### 6. 1-Click Revert / Uninstall
1. Go to **Admin → System Tools → EPrints Bazaar** → click **Disable** → click **Uninstall**.
2. Run `generate_static <ARCHIVE_ID>`, `epadmin reload <ARCHIVE_ID>`, and `sudo systemctl restart apache2`.
3. Your original theme returns completely intact.

---

## Bahasa Indonesia

### 1. Prasyarat & Arsitektur
- **EPrints 3.3.x** (teruji pada EPrints 3.3.16), Apache2 dengan `mod_perl2`.
- **100% Non-Destruktif:** Tidak menimpa `default.xml`, `index.xpage`, maupun `custom.css` bawaan repositori Anda.
- **100% Aset Lokal (Zero CDN):** Membawa font WOFF2 (`Plus Jakarta Sans`) dan ikon vektor SVG langsung di dalam paket EPM.

### 2. Pemasangan lewat EPrints Bazaar
1. **Dari EPrints Bazaar Online:**
   - Login sebagai **Admin** → buka **Admin → System Tools → EPrints Bazaar** → tab **Available**.
   - Cari **Teliksandi Theme** → klik **Install** → lalu klik **Enable**.
2. **Atau Unggah File `.epm` Manual (dari GitHub Releases / folder `dist/`):**
   - Unduh `teliksandi_theme-2.0.5.epm`.
   - Buka **Admin → System Tools → EPrints Bazaar**, unggah file `.epm`, klik **Install**, lalu klik **Enable**.

### 3. Regenerate Aset Statis & Restart Apache
```bash
sudo -u eprints /usr/share/eprints3/bin/generate_static <ARCHIVE_ID>
sudo -u eprints /usr/share/eprints3/bin/epadmin reload <ARCHIVE_ID>
sudo systemctl restart apache2
```
Lakukan **hard refresh** (`Ctrl + Shift + R`) di browser desktop maupun HP Anda.

### 4. Kustomisasi Warna Institusi & Opsi (Opsional)
Sunting `archives/<ARCHIVE_ID>/cfg/cfg.d/z_teliksandi_theme.pl`:
- **Palet Warna Hex:** `primary`, `primary_mid`, `primary_hover`, `accent`, `bg`, `surface`, dll. sesuai identitas kampus Anda.
- **Opsi Fitur:** `enabled` (`1`/`0`), `disable_external_fonts`, `enable_workspace_mode`, dan `add_subject_map_nav`.
Setelah diubah, jalankan `epadmin reload <ARCHIVE_ID>` dan restart Apache.

### 5. Verifikasi
- Halaman publik (`https://<domain-anda>/`): tata letak institusi tetap terjaga dengan tipografi lokal.
- Area setelah login (`/cgi/users/home`) di **desktop** (sidebar bisa diciutkan `258px ↔ 72px`, grid kartu Admin Tools, textarea abstrak bisa ditarik lebar/tinggi) maupun **smartphone** (`< 992px`, tombol **Menu** & drawer dengan tombol tutup `×`).

### 6. Undo / Uninstall 1-Klik
1. Buka **Admin → System Tools → EPrints Bazaar** → klik **Disable** → klik **Uninstall**.
2. Jalankan `generate_static <ARCHIVE_ID>`, `epadmin reload <ARCHIVE_ID>`, dan `sudo systemctl restart apache2`.
