# KDP PIC

Aplikasi web mobile-first berbasis **Next.js 16 (App Router)** dan **React 19** untuk **PIC Wilayah (PW)** dan **PIC Kotak (PK)** dalam mengelola siklus operasional kotak donasi: penerimaan/pengiriman ekspedisi, pemasangan, pembukaan (unboxing), penyetoran, pemantauan peta lokasi, serta cetak/scan QR Code.

## Tech Stack

- **Framework:** Next.js `16.5.1` (Turbopack, Standalone Output), React `19.3.1`, TypeScript `5.9`
- **UI & Styling:** Tailwind CSS `3.4`, Radix UI, Lucide Icons, Recharts, Leaflet
- **State & Validasi:** TanStack Query v5, Axios, React Hook Form, Zod
- **Testing & Linting:** Jest (`ts-jest`), Testing Library, ESLint 9 (`eslint-config-next`)

## Prasyarat & Environment Variables

Buat file `.env` di root project (file `.env` diabaikan oleh Git):

```env
BASE_API="https://apifk.rurosi.my.id"
# Opsional: set "true" jika aplikasi berjalan di balik HTTPS
# COOKIE_SECURE="true"
```

> **Catatan:** `BASE_API` di-inline ke bundle client saat build (`next.config.mjs`). Jika `BASE_API` diubah, lakukan build ulang (`npm run build` atau `docker compose up -d --build`).

## Menjalankan Secara Lokal

```powershell
# Install dependencies
npm install

# Development server (localhost:3000)
npm run dev2

# Development server (bind 192.168.1.2:3000)
npm run dev

# Lint, TypeScript check, Test, dan Production Build
npm run lint
npx tsc --noEmit
npm test
npm run build
```

## Simulasi Backend (Mock Backend)

Jika backend utama sedang tidak tersedia, jalankan mock backend lokal di folder `mock-backend/`:

```powershell
# Terminal 1: Jalankan mock backend (http://localhost:4000)
node mock-backend/server.mjs

# Terminal 2: Jalankan Next.js mengarah ke mock backend
$env:BASE_API="http://localhost:4000"; npm run dev2
```

Akun demo login:
- **PIC Wilayah (PW):** `pw` / `123`
- **PIC Kotak (PK):** `pk` / `123`

## Deployment dengan Docker

Project sudah dilengkapi `Dockerfile` (multi-stage standalone build), `.dockerignore`, dan `docker-compose.yml`:

```powershell
# Build & jalankan container di port 3000
docker compose up -d --build
```

Atau build manual dengan custom `BASE_API`:

```powershell
docker build --build-arg BASE_API=https://apifk.rurosi.my.id -t kdp-pic:latest .
docker run -d -p 3000:3000 -e BASE_API=https://apifk.rurosi.my.id -e COOKIE_SECURE=false --name kdp-pic kdp-pic:latest
```
