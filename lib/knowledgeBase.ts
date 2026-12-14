// lib/knowledgeBase.ts

export const BOBOT_GEJALA: Record<string, number> = {
  G01: 0.8, G02: 0.8, G03: 0.7, G04: 0.6, G05: 0.5, G06: 0.6, // H1 (Kelelahan Emosional)
  G07: 0.8, G08: 0.8, G09: 0.7, G10: 0.6, G11: 0.6, G12: 0.7, // H2 (Sinisme)
  G13: 0.8, G14: 0.7, G15: 0.7, G16: 0.6, G17: 0.6, G18: 0.7, // H3 (Efikasi Akademik)
};

// Aturan Forward Chaining (Tabel 5.4d)
export const ATURAN = [
  { id: "R01", kelas: "K3", cf: 0.90, kondisi: ["H1_Tinggi", "H2_Tinggi"] },
  { id: "R02", kelas: "K3", cf: 0.90, kondisi: ["H1_Tinggi", "H3_Tinggi"] },
  { id: "R03", kelas: "K3", cf: 0.85, kondisi: ["H2_Tinggi", "H3_Tinggi"] },
  { id: "R04", kelas: "K2", cf: 0.80, kondisi: ["H1_SedangAtas", "H2_SedangAtas"] },
  { id: "R05", kelas: "K2", cf: 0.80, kondisi: ["H1_SedangAtas", "H3_SedangAtas"] },
  { id: "R06", kelas: "K2", cf: 0.75, kondisi: ["H2_SedangAtas", "H3_SedangAtas"] },
  { id: "R07", kelas: "K2", cf: 0.70, kondisi: ["H1_Tinggi"] },
  { id: "R08", kelas: "K1", cf: 0.70, kondisi: ["H1_SedangAtas", "H2_SedangAtas", "H3_SedangAtas"] }, // Menggunakan logika OR di engine
  { id: "R09", kelas: "K0", cf: 0.90, kondisi: ["H1_Rendah", "H2_Rendah", "H3_Rendah"] },
];

export const REKOMENDASI = {
  K0: "Pertahankan pola belajar dan istirahat yang sehat; lakukan skrining ulang secara berkala.",
  K1: "Atur ulang jadwal belajar, lakukan aktivitas pemulihan, bicarakan beban studi dengan dosen pembimbing; skrining ulang dalam 2-4 minggu.",
  K2: "Seluruh saran K1; dianjurkan berkonsultasi dengan konselor kampus, meninjau prioritas beban studi; skrining ulang dalam 2 minggu.",
  K3: "Sangat dianjurkan berkonsultasi dengan konselor atau psikolog dalam waktu dekat. Jangan menunggu kondisi memburuk.",
};