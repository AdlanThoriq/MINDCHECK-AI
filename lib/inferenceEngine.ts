// lib/inferenceEngine.ts
import { BOBOT_GEJALA, ATURAN, REKOMENDASI } from "./knowledgeBase";

export function hitungSkrining(jawaban: Record<string, number>) {
  // 1. Hitung Skor per Dimensi (S = Σ(w*u) / Σw)
  const hitungDimensi = (start: number, end: number) => {
    let sumWU = 0;
    let sumW = 0;
    for (let i = start; i <= end; i++) {
      const kode = `G${i.toString().padStart(2, "0")}`;
      const w = BOBOT_GEJALA[kode] || 0;
      const u = jawaban[kode] || 0;
      sumWU += w * u;
      sumW += w;
    }
    return sumW > 0 ? sumWU / sumW : 0;
  };

  const S_H1 = hitungDimensi(1, 6);  // Kelelahan Emosional
  const S_H2 = hitungDimensi(7, 12); // Sinisme
  const S_H3 = hitungDimensi(13, 18); // Efikasi

  // Tentukan Level (Tabel 5.4c)
  const getLevel = (s: number) => {
    if (s < 0.35) return "Rendah";
    if (s < 0.60) return "Sedang";
    return "Tinggi";
  };

  const L_H1 = getLevel(S_H1);
  const L_H2 = getLevel(S_H2);
  const L_H3 = getLevel(S_H3);

  // 2. Forward Chaining (Cocokkan Fakta dengan Aturan)
  const firedRules: any[] = [];
  
  ATURAN.forEach(rule => {
    let isMatch = false;
    let cfPremis = 0;

    // Logika Pencocokan Kondisi Aturan
    if (rule.id === "R08") {
       // R08 pakai OR (jika salah satu Sedang/Tinggi)
       if (L_H1 !== "Rendah" || L_H2 !== "Rendah" || L_H3 !== "Rendah") isMatch = true;
       cfPremis = Math.max(S_H1, S_H2, S_H3); // Menggunakan Max untuk OR
    } else {
       // Aturan lain pakai AND
       const cekKondisi = (kondisi: string) => {
         if (kondisi === "H1_Tinggi") return L_H1 === "Tinggi";
         if (kondisi === "H2_Tinggi") return L_H2 === "Tinggi";
         if (kondisi === "H3_Tinggi") return L_H3 === "Tinggi";
         if (kondisi === "H1_SedangAtas") return L_H1 === "Sedang" || L_H1 === "Tinggi";
         if (kondisi === "H2_SedangAtas") return L_H2 === "Sedang" || L_H2 === "Tinggi";
         if (kondisi === "H3_SedangAtas") return L_H3 === "Sedang" || L_H3 === "Tinggi";
         if (kondisi === "H1_Rendah") return L_H1 === "Rendah";
         if (kondisi === "H2_Rendah") return L_H2 === "Rendah";
         if (kondisi === "H3_Rendah") return L_H3 === "Rendah";
         return false;
       };
       
       isMatch = rule.kondisi.every(cekKondisi);
       // CF Premis pakai Min untuk AND
       cfPremis = Math.min(S_H1, S_H2, S_H3); 
    }

    if (isMatch) {
      firedRules.push({
        ...rule,
        cfKesimpulan: rule.cf * cfPremis
      });
    }
  });

  // 3. Kombinasi Certainty Factor per Kelas
  const combineCF = (rules: any[]) => {
    if (rules.length === 0) return 0;
    return rules.reduce((acc, curr, index) => {
      if (index === 0) return curr.cfKesimpulan;
      return acc + curr.cfKesimpulan * (1 - acc);
    }, 0);
  };

  const CF_K3 = combineCF(firedRules.filter(r => r.kelas === "K3"));
  const CF_K2 = combineCF(firedRules.filter(r => r.kelas === "K2"));
  const CF_K1 = combineCF(firedRules.filter(r => r.kelas === "K1"));
  const CF_K0 = combineCF(firedRules.filter(r => r.kelas === "K0"));

  // 4. Resolusi Kelas (Pilih keparahan tertinggi dengan CF >= 0.50)
  let hasilKelas = "Belum dapat disimpulkan";
  let cfFinal = 0;
  
  if (CF_K3 >= 0.50) { hasilKelas = "K3"; cfFinal = CF_K3; }
  else if (CF_K2 >= 0.50) { hasilKelas = "K2"; cfFinal = CF_K2; }
  else if (CF_K1 >= 0.50) { hasilKelas = "K1"; cfFinal = CF_K1; }
  else if (CF_K0 >= 0.50) { hasilKelas = "K0"; cfFinal = CF_K0; }

  return {
    skor: { H1: S_H1, H2: S_H2, H3: S_H3 },
    level: { H1: L_H1, H2: L_H2, H3: L_H3 },
    hasilKelas,
    cfFinal,
    rekomendasi: hasilKelas !== "Belum dapat disimpulkan" ? REKOMENDASI[hasilKelas as keyof typeof REKOMENDASI] : "Silakan konsultasi dengan konselor.",
    aturanTerpicu: firedRules
  };
}