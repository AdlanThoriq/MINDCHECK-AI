"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function HalamanConsent() {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);

  const handleLanjut = () => {
    if (isChecked) {
      router.push("/kuesioner"); 
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-800 p-6 md:p-12 flex items-center justify-center relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-2xl w-full bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg shadow-emerald-900/5">
        
        {/* Tombol Kembali */}
        <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Kembali ke Dashboard
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl shadow-sm">
            <ShieldCheck size={28} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Persetujuan (Informed Consent)</h1>
        </div>

        <div className="space-y-4 text-gray-700 mb-8">
          <p>Sebelum memulai skrining, harap baca informasi berikut dengan saksama:</p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li><strong>Tujuan:</strong> Skrining ini bertujuan untuk mendeteksi dini indikasi gejala <em>burnout</em> akademik berdasarkan jawaban yang Anda berikan.</li>
            <li><strong>Bukan Diagnosis:</strong> Hasil skrining ini <strong>bukan diagnosis klinis</strong> dan tidak menggantikan penilaian dari psikolog, konselor, atau tenaga medis profesional.</li>
            <li><strong>Privasi Data:</strong> Jawaban dan hasil skrining Anda akan disimpan secara aman dan bersifat rahasia. Data hanya akan ditampilkan kepada Anda, dan data agregat anonim dapat digunakan untuk keperluan akademik.</li>
            <li><strong>Batasan Sistem:</strong> Sistem menggunakan penalaran <em>Forward Chaining</em> dan <em>Certainty Factor</em>. Jika sistem mendeteksi tanda bahaya (red flag), proses klasifikasi akan dihentikan dan Anda akan diarahkan ke layanan bantuan.</li>
          </ul>
        </div>

        {/* Kotak Centang */}
        <div className={`p-4 rounded-xl border mb-8 flex items-start gap-3 transition-all duration-200 ${
          isChecked 
            ? "bg-emerald-50/90 border-emerald-300" 
            : "bg-white/70 border-gray-200"
        }`}>
          <input 
            type="checkbox" 
            id="consent" 
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            className="mt-1 w-5 h-5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer"
          />
          <label htmlFor="consent" className="text-sm text-gray-700 cursor-pointer select-none">
            Saya telah membaca dan memahami informasi di atas. Saya memberikan persetujuan secara sadar dan sukarela untuk berpartisipasi dalam skrining ini.
          </label>
        </div>

        {/* Tombol Aksi */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <Link href="/dashboard">
            <Button className="w-full sm:w-auto bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold">
              Batal
            </Button>
          </Link>
          <Button 
            onClick={handleLanjut} 
            disabled={!isChecked}
            className={`w-full sm:w-auto font-semibold transition-all duration-200 ${
              isChecked 
                ? "bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 border-0" 
                : "bg-gray-100 text-gray-400 cursor-not-allowed border-0"
            }`}
          >
            <CheckCircle2 className="mr-2" size={18} />
            Saya Setuju & Lanjutkan
          </Button>
        </div>

      </div>
    </div>
  );
}