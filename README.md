# MindCheck AI

**MindCheck AI** adalah aplikasi web untuk membantu mahasiswa mengenali indikasi *burnout* akademik secara lebih dini melalui kuesioner terstruktur, penalaran berbasis aturan (*Forward Chaining* dan *Certainty Factor*), serta asisten tanya jawab interaktif (**MindAssist AI**).

> **Catatan:** Aplikasi ini bersifat edukatif dan skrining awal, bukan pengganti diagnosis medis atau konsultasi profesional.

---

## Fitur Utama

- **Autentikasi & Akun Tersimpan (`/register`, `/login`)**
  - Pendaftaran akun dengan nama lengkap, email, dan password.
  - Penyimpanan sesi aktif dan opsi **Ingat email & password** melalui `localStorage` sehingga pengguna tidak perlu memasukkan ulang akun saat kembali masuk.
- **Skrining Burnout Akademik (`/kuesioner`, `/consent`)**
  - Kuesioner terstruktur berisi 18 butir pernyataan untuk mengukur kelelahan, sinisme, dan efikasi akademik.
- **Mesin Inferensi Pakar (`lib/inferenceEngine.ts`, `lib/knowledgeBase.ts`)**
  - Pemrosesan jawaban menggunakan metode *Forward Chaining* dan *Certainty Factor* untuk menghasilkan tingkat indikasi *burnout* yang transparan beserta penjelasan aturan.
- **Dashboard, Hasil & Riwayat (`/dashboard`, `/hasil`, `/riwayat`, `/profile`, `/bantuan`)**
  - Ringkasan kondisi, riwayat skrining pengguna, rekomendasi tindak lanjut, dan informasi layanan bantuan.
- **MindAssist AI (`/chatbot`, `/api/chat`)**
  - Chatbot interaktif untuk tanya jawab seputar gejala *burnout* dan tips penanganannya.

---

## Teknologi yang Digunakan

- **Framework:** Next.js 16 (App Router) & React 19
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4
- **Ikon:** Lucide React
- **AI SDK:** `ai`, `@ai-sdk/react`, `@ai-sdk/google`, `@ai-sdk/openai`

---

## Struktur Direktori

```text
MINDCHECK-AI-main2/
├── app/
│   ├── api/chat/        # Endpoint API chatbot MindAssist AI
│   ├── bantuan/         # Halaman informasi bantuan
│   ├── chatbot/         # Halaman asisten interaktif MindAssist AI
│   ├── consent/         # Halaman persetujuan sebelum skrining
│   ├── dashboard/       # Halaman utama pengguna setelah login
│   ├── hasil/           # Halaman hasil & penjelasan skrining
│   ├── kuesioner/       # Halaman pengisian kuesioner
│   ├── login/           # Halaman masuk akun
│   ├── profile/         # Halaman profil pengguna
│   ├── register/        # Halaman pendaftaran akun
│   ├── riwayat/         # Halaman riwayat skrining
│   ├── layout.tsx       # Root layout & metadata aplikasi
│   └── page.tsx         # Landing page
├── components/          # Komponen UI reusable
├── docs/                # Dokumentasi proyek
├── lib/
│   ├── auth.ts          # Manajemen autentikasi lokal (localStorage)
│   ├── inferenceEngine.ts
│   └── knowledgeBase.ts
└── public/              # Aset statis
```

---

## Cara Menjalankan Proyek

1. **Install dependencies** (jika belum terpasang):
   ```bash
   npm install
   ```

2. **Jalankan server development:**
   ```bash
   npm run dev
   ```

3. Buka browser dan akses [http://localhost:3000](http://localhost:3000).

4. **Perintah lainnya:**
   ```bash
   npm run build   # Build aplikasi untuk produksi
   npm run start   # Jalankan hasil build produksi
   npm run lint    # Cek kualitas kode dengan ESLint
   ```

---

## Konteks Proyek

Proyek Mata Kuliah Kecerdasan Buatan — Universitas Bhayangkara Jakarta Raya (2026).
