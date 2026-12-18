# Mock Backend KDP PIC

Simulasi backend lokal untuk testing aplikasi **kdp-pic** saat backend utama sedang down.
Seluruh file mock berada di folder `mock-backend/` tanpa mengubah kode aplikasi di `src/` maupun `.env`.

## Cara Menjalankan

1. **Jalankan Mock Backend** (Terminal 1):
   ```powershell
   node mock-backend/server.mjs
   ```
   Server berjalan di `http://localhost:4000`.

2. **Jalankan Next.js dengan `BASE_API` mengarah ke Mock Backend** (Terminal 2):
   ```powershell
   $env:BASE_API="http://localhost:4000"; npm.cmd run dev2
   ```
   Buka `http://localhost:3000` di browser.

## Akun Demo Login

- **PIC Wilayah (PW):**
  - Username: `pw`
  - Password: `123`
- **PIC Kotak (PK):**
  - Username: `pk`
  - Password: `123`
