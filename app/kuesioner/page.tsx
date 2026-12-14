"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ArrowRight, ShieldAlert, HeartHandshake, PhoneCall } from "lucide-react";
import Link from "next/link";
import { hitungSkrining } from "@/lib/inferenceEngine";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

const DAFTAR_SOAL = [
  { id: "G01", teks: "Merasa lelah secara mental setelah seharian kuliah atau mengerjakan tugas." },
  { id: "G02", teks: "Merasa terkuras secara emosional oleh tuntutan studi." },
  { id: "G03", teks: "Merasa lelah sejak pagi saat membayangkan aktivitas kuliah hari itu." },
  { id: "G04", teks: "Sulit tidur atau sering terbangun karena memikirkan beban studi." },
  { id: "G05", teks: "Keluhan fisik (sakit kepala, nyeri otot) saat tekanan akademik meningkat." },
  { id: "G06", teks: "Mudah tersinggung atau emosi tidak stabil terkait beban studi." },
  { id: "G07", teks: "Kehilangan minat dan antusiasme terhadap perkuliahan." },
  { id: "G08", teks: "Merasa kuliah dan tugas-tugas tidak bermakna." },
  { id: "G09", teks: "Bersikap acuh atau sinis terhadap dosen, teman, atau kegiatan akademik." },
  { id: "G10", teks: "Menarik diri dari interaksi atau kegiatan kampus." },
  { id: "G11", teks: "Menunda atau menghindari tugas dan sering tidak hadir kuliah." },
  { id: "G12", teks: "Meragukan manfaat studi yang sedang dijalani." },
  { id: "G13", teks: "Merasa tidak mampu menyelesaikan tugas kuliah dengan baik." },
  { id: "G14", teks: "Merasa prestasi atau kontribusi akademik menurun." },
  { id: "G15", teks: "Sulit berkonsentrasi dan mengingat materi." },
  { id: "G16", teks: "Tidak percaya diri saat diskusi, presentasi, atau ujian." },
  { id: "G17", teks: "Merasa kewalahan dan sulit menentukan prioritas tugas." },
  { id: "G18", teks: "Merasa gagal meskipun sudah berusaha keras." },
];

const OPSI = [
  { label: "Tidak Pernah", value: 0 }, { label: "Jarang", value: 0.25 },
  { label: "Kadang-kadang", value: 0.5 }, { label: "Sering", value: 0.75 }, { label: "Selalu", value: 1 },
];

export default function HalamanKuesioner() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [jawaban, setJawaban] = useState<Record<string, number>>({});
  const [redFlag1, setRedFlag1] = useState<boolean | null>(null);
  const [redFlag2, setRedFlag2] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const isRedFlagStage = step >= 18;
  const progress = ((step + 1) / 20) * 100;

  const handleNext = () => {
    if (step < 19) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      
      const userData = localStorage.getItem("mindcheck_user");
      if (!userData) {
        router.push("/login");
        return;
      }
      const user = JSON.parse(userData);

      const isRedFlagDetected = redFlag1 === true || redFlag2 === true;

      if (isRedFlagDetected) {
        setIsLoading(false);
        
        const hasilRedFlag = {
          id: Date.now(),
          tanggal: new Date().toLocaleString("id-ID", { dateStyle: 'long', timeStyle: 'short' }),
          hasilKelas: "RED_FLAG",
          cfFinal: 0,
          skor: { H1: 0, H2: 0, H3: 0 },
          level: { H1: "-", H2: "-", H3: "-" },
          aturanTerpicu: [],
          rekomendasi: "Sistem menghentikan skrining karena mendeteksi tanda bahaya. Segera hubungi layanan konseling atau profesional kesehatan mental."
        };

        localStorage.setItem(`mindcheck_result_${user.email}`, JSON.stringify(hasilRedFlag));

        const riwayatKey = `mindcheck_history_${user.email}`;
        const riwayatLama = localStorage.getItem(riwayatKey);
        const riwayatArray = riwayatLama ? JSON.parse(riwayatLama) : [];
        riwayatArray.unshift(hasilRedFlag);
        localStorage.setItem(riwayatKey, JSON.stringify(riwayatArray));

        setShowModal(true);
        return;
      }

      const hasilAkhir = hitungSkrining(jawaban);
      
      const hasilDenganTanggal = {
        ...hasilAkhir,
        id: Date.now(),
        tanggal: new Date().toLocaleString("id-ID", { dateStyle: 'long', timeStyle: 'short' })
      };

      localStorage.setItem(`mindcheck_result_${user.email}`, JSON.stringify(hasilDenganTanggal));

      const riwayatKey = `mindcheck_history_${user.email}`;
      const riwayatLama = localStorage.getItem(riwayatKey);
      const riwayatArray = riwayatLama ? JSON.parse(riwayatLama) : [];
      riwayatArray.unshift(hasilDenganTanggal);
      localStorage.setItem(riwayatKey, JSON.stringify(riwayatArray));
      
      router.push("/hasil");
    }
  };

  const handleKeBantuan = () => {
    setShowModal(false);
    router.push("/bantuan");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] p-6 md:p-12 flex justify-center relative overflow-hidden">
      <AnimatedBackground />

      {/* MODAL CUSTOM RED FLAG (efek kaca) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/60 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center shadow-inner">
                <HeartHandshake size={40} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">Kami Peduli Keselamatan Anda</h2>
            <p className="text-center text-gray-600 mb-8 leading-relaxed">
              Berdasarkan jawaban Anda, sistem mendeteksi adanya tanda bahaya. Proses skrining dihentikan untuk sementara waktu.
              <br/><br/>
              <strong>Anda tidak sendirian.</strong> Mohon hubungi layanan profesional.
            </p>
            <div className="space-y-3">
              <Button onClick={handleKeBantuan} className="w-full py-4 text-lg bg-gradient-to-r from-red-500 via-rose-500 to-red-600 hover:from-red-600 hover:via-rose-600 hover:to-red-700 text-white shadow-lg shadow-red-200 border-0 font-semibold">
                <PhoneCall size={20} className="mr-2" /> Lihat Layanan Bantuan
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-3xl w-full relative z-10">
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 mb-4 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Keluar
          </Link>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-emerald-600">
              {isRedFlagStage ? "Pemeriksaan Keselamatan" : `Pertanyaan ${step + 1} dari 18`}
            </span>
            <span className="text-sm text-gray-600 font-medium">{Math.round(progress)}% Selesai</span>
          </div>
          <div className="w-full bg-gray-200/80 rounded-full h-2.5">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Kartu Pertanyaan dengan efek kaca */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg shadow-emerald-900/5 mb-6 min-h-[300px] flex flex-col justify-center">
          {!isRedFlagStage ? (
            <>
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-8 leading-relaxed">
                "{DAFTAR_SOAL[step].teks}"
              </h2>
              <div className="space-y-3">
                {OPSI.map((opsi) => (
                  <label key={opsi.value} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                    jawaban[DAFTAR_SOAL[step].id] === opsi.value 
                      ? "border-emerald-500 bg-emerald-50/90 ring-2 ring-emerald-500 shadow-sm" 
                      : "border-gray-200 bg-white/60 hover:bg-white/90"
                  }`}>
                    <input type="radio" name={`q-${step}`} checked={jawaban[DAFTAR_SOAL[step].id] === opsi.value} onChange={() => setJawaban({...jawaban, [DAFTAR_SOAL[step].id]: opsi.value})} className="w-5 h-5 text-emerald-600 focus:ring-emerald-500" />
                    <span className="ml-4 text-gray-700 font-medium">{opsi.label}</span>
                  </label>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-4 shadow-inner">
                <ShieldAlert size={32} />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                {step === 18 
                  ? "Apakah Anda pernah memiliki pikiran untuk menyakiti diri sendiri atau merasa lebih baik tidak ada?" 
                  : "Apakah Anda merasa sangat putus asa sehingga sulit menjalankan aktivitas dasar (makan, tidur) selama ≥ 2 minggu terakhir?"}
              </h2>
              <p className="text-gray-500 mb-8 text-sm">Pertanyaan ini penting untuk keselamatan Anda. Jawaban Anda bersifat rahasia.</p>
              
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => step === 18 ? setRedFlag1(false) : setRedFlag2(false)} 
                  className={`px-8 py-3 rounded-xl border font-bold text-lg transition-all ${
                    (step === 18 ? redFlag1 === false : redFlag2 === false)
                      ? "bg-emerald-100 border-emerald-500 text-emerald-700 ring-2 ring-emerald-500 shadow-sm" 
                      : "bg-white/80 border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Tidak
                </button>
                <button 
                  onClick={() => step === 18 ? setRedFlag1(true) : setRedFlag2(true)} 
                  className={`px-8 py-3 rounded-xl border font-bold text-lg transition-all ${
                    (step === 18 ? redFlag1 === true : redFlag2 === true)
                      ? "bg-red-100 border-red-500 text-red-700 ring-2 ring-red-500 shadow-sm" 
                      : "bg-white/80 border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Ya
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tombol Navigasi */}
        <div className="flex justify-between">
          <Button 
            onClick={() => setStep(step - 1)} 
            disabled={step === 0 || isLoading}
            className="bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold"
          >
            Sebelumnya
          </Button>
          
          <Button 
            onClick={handleNext} 
            disabled={
              (isRedFlagStage 
                ? (step === 18 ? redFlag1 === null : redFlag2 === null) 
                : jawaban[DAFTAR_SOAL[step].id] === undefined) 
              || isLoading
            } 
            isLoading={isLoading}
            className={`font-semibold transition-all duration-200 ${
              isLoading || (isRedFlagStage ? (step === 18 ? redFlag1 === null : redFlag2 === null) : jawaban[DAFTAR_SOAL[step].id] === undefined)
                ? "bg-gray-100 text-gray-400 cursor-not-allowed border-0"
                : "bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 border-0"
            }`}
          >
            {step === 19 ? "Selesai & Lihat Hasil" : "Selanjutnya"}
            {!isLoading && step !== 19 && <ArrowRight size={18} className="ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}