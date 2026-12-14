"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ShieldAlert, CheckCircle, BrainCircuit, Activity, ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

function HasilContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idFromUrl = searchParams.get("id");
  
  const [hasil, setHasil] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem("mindcheck_user");
    if (userData) {
      const user = JSON.parse(userData);
      
      if (idFromUrl) {
        const historyData = localStorage.getItem(`mindcheck_history_${user.email}`);
        if (historyData) {
          const riwayatArray = JSON.parse(historyData);
          const foundResult = riwayatArray.find((item: any) => item.id.toString() === idFromUrl);
          if (foundResult) {
            setHasil(foundResult);
            return;
          }
        }
        router.push("/riwayat");
      } else {
        const savedResult = localStorage.getItem(`mindcheck_result_${user.email}`);
        if (savedResult) {
          setHasil(JSON.parse(savedResult));
        } else {
          router.push("/dashboard");
        }
      }
    } else {
      router.push("/login");
    }
  }, [router, idFromUrl]);

  if (!hasil) return <div className="p-12 text-center text-gray-600">Memuat hasil...</div>;

  const isRedFlag = hasil.hasilKelas === "RED_FLAG";
  const isBahaya = hasil.hasilKelas === "K3" || hasil.hasilKelas === "K2";
  
  const warnaBg = isRedFlag
    ? "bg-red-50/90 text-red-800 border-red-200"
    : isBahaya 
    ? "bg-amber-50/90 text-amber-800 border-amber-200" 
    : "bg-emerald-50/90 text-emerald-800 border-emerald-200";

  const judulHasil = isRedFlag
    ? "Skrining Dihentikan (Tanda Bahaya)"
    : {
        K3: "Indikasi Burnout Tinggi",
        K2: "Indikasi Burnout Sedang",
        K1: "Gejala Ringan (Waspada)",
        K0: "Tidak Terindikasi",
      }[hasil.hasilKelas as string] || "Belum Dapat Disimpulkan";

  return (
    <div className="min-h-screen bg-[#FAFAFA] p-6 md:p-12 relative overflow-hidden">
      <AnimatedBackground />

      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        
        {/* Kartu Header Hasil */}
        <div className={`p-8 rounded-2xl border backdrop-blur-md shadow-lg shadow-emerald-900/5 ${warnaBg}`}>
          <div className="flex items-center gap-4 mb-4">
            {isBahaya || isRedFlag ? <ShieldAlert size={36} /> : <CheckCircle size={36} />}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{judulHasil}</h1>
              <p className="opacity-80 font-medium">Hasil Skrining Burnout Akademik</p>
            </div>
          </div>
          
          {!isRedFlag && (
            <div className="bg-white/80 p-4 rounded-xl mt-4 border border-white/60 text-gray-800">
              <p className="text-sm font-semibold mb-1 text-gray-700">Tingkat Keyakinan Sistem (Certainty Factor)</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-gray-900">{(hasil.cfFinal * 100).toFixed(1)}%</span>
                <span className="text-sm mb-1 opacity-70">CF Final</span>
              </div>
              <p className="text-xs mt-2 opacity-70 italic">*CF bukan probabilitas medis, melainkan ukuran keyakinan sistem pakar berdasarkan aturan yang terpicu.</p>
            </div>
          )}
        </div>

        {/* Kartu Skor Dimensi (Sembunyikan jika Red Flag karena tidak ada hitungan) */}
        {!isRedFlag && hasil.skor && (
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-lg shadow-emerald-900/5 text-gray-800">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900">
              <Activity size={20} className="text-emerald-600"/> Skor Dimensi Anda
            </h2>
            <div className="space-y-4">
              {[
                { label: "Kelelahan Emosional", s: hasil.skor.H1, l: hasil.level.H1 },
                { label: "Sinisme", s: hasil.skor.H2, l: hasil.level.H2 },
                { label: "Efikasi Akademik", s: hasil.skor.H3, l: hasil.level.H3 }
              ].map((dim, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{dim.label}</span>
                    <span className="text-gray-600 font-medium">{(dim.s * 100).toFixed(1)}% ({dim.l})</span>
                  </div>
                  <div className="w-full bg-gray-200/80 rounded-full h-2.5">
                    <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${dim.s * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Kartu Penjelasan Aturan */}
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-lg shadow-emerald-900/5 text-gray-800">
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2 text-gray-900">
            <BrainCircuit size={20} className="text-emerald-600"/> Mengapa hasilnya demikian?
          </h2>
          <p className="text-sm text-gray-600 mb-4">Sistem menembakkan aturan berikut berdasarkan jawaban Anda:</p>
          <ul className="space-y-2 text-sm text-gray-700">
            {hasil.aturanTerpicu && hasil.aturanTerpicu.length > 0 ? (
              hasil.aturanTerpicu.map((rule: any, idx: number) => (
                <li key={idx} className="bg-white/90 p-3 rounded-lg border border-gray-200 flex justify-between text-gray-800">
                  <span><strong className="text-gray-900">{rule.id}</strong> (Kelas {rule.kelas})</span>
                  <span className="text-gray-600 font-medium">CF: {(rule.cfKesimpulan).toFixed(4)}</span>
                </li>
              ))
            ) : (
              <li className="bg-gray-50 p-3 rounded-lg text-gray-600">Tidak ada aturan yang memenuhi ambang batas / skrining dihentikan.</li>
            )}
          </ul>
        </div>

        {/* Kartu Rekomendasi & Tombol */}
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-white/60 shadow-lg shadow-emerald-900/5 text-gray-800">
          <h2 className="text-lg font-bold mb-3 text-gray-900">Rekomendasi Tindak Lanjut</h2>
          <p className="text-gray-700 leading-relaxed mb-6">{hasil.rekomendasi}</p>
          <div className="flex flex-wrap gap-4">
            <Link href={idFromUrl ? "/riwayat" : "/dashboard"}>
              <Button className="bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold">
                <ArrowLeft className="mr-2" size={18} />
                Kembali ke {idFromUrl ? "Riwayat" : "Dashboard"}
              </Button>
            </Link>
            <Button 
              onClick={() => window.print()}
              className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-md shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold"
            >
              <Printer className="mr-2" size={18} />
              Cetak Hasil
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function HalamanHasil() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Memuat...</div>}>
      <HasilContent />
    </Suspense>
  );
}