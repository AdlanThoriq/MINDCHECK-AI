"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, HeartPulse, History, ArrowRight, Activity, LogOut, ShieldAlert, MessageSquare, Sparkles, ClipboardCheck, LifeBuoy } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function DashboardMahasiswa() {
  const router = useRouter();
  const [user, setUser] = useState<{ nama: string; email: string } | null>(null);
  const [lastResult, setLastResult] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Ambil user dari localStorage sekali saat mount
  useEffect(() => {
    const userData = localStorage.getItem("mindcheck_user");
    if (!userData) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  // Ambil hasil terakhir setiap kali user berubah (email berbeda)
  useEffect(() => {
    if (!user) return;

    // Reset dulu agar data akun lama tidak nyangkut
    setLastResult(null);

    let resultData = localStorage.getItem(`mindcheck_result_${user.email}`);
    let resultObj = resultData ? JSON.parse(resultData) : null;

    if (!resultObj) {
      const historyData = localStorage.getItem(`mindcheck_history_${user.email}`);
      if (historyData) {
        const historyArray = JSON.parse(historyData);
        if (historyArray.length > 0) {
          resultObj = historyArray[0];
          localStorage.setItem(`mindcheck_result_${user.email}`, JSON.stringify(resultObj));
        }
      }
    }

    setLastResult(resultObj);
    setIsLoaded(true);
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("mindcheck_user");
    if (user) {
      localStorage.removeItem(`mindcheck_result_${user.email}`);
    }
    router.push("/login");
  };

  if (!user || !isLoaded) return null;

  const isRedFlag = lastResult?.hasilKelas === "RED_FLAG";

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-800 p-6 md:p-12 relative overflow-hidden">
      <AnimatedBackground />

      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 capitalize">Halo, {user.nama} 👋</h1>
            <p className="text-gray-500 mt-1">Selamat datang di ruang amanmu untuk mengenali tanda-tanda burnout.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/profile">
              <Button className="bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold">
                Profil Saya
              </Button>
            </Link>

            <Button 
              onClick={handleLogout}
              className="bg-white hover:bg-red-50 text-red-600 border-2 border-red-300 hover:border-red-500 shadow-sm hover:shadow-md hover:shadow-red-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold"
            >
              <LogOut size={16} className="mr-2"/> Keluar
            </Button>
          </div>
        </header>

        {/* Main CTA Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg shadow-emerald-900/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60 pointer-events-none -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-50 rounded-full blur-3xl opacity-40 pointer-events-none -ml-16 -mb-16" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 text-emerald-800 text-sm font-medium mb-4">
              <ShieldCheck size={16} /> <span>Privasi Terjamin & Bukan Diagnosis Medis</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Siap untuk Skrining?</h2>
            <p className="text-gray-600 mb-6">
              Sistem akan memproses jawabanmu menggunakan metode Forward Chaining dan Certainty Factor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/consent">
                <Button className="text-lg px-8 py-3 w-full sm:w-auto bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold">
                  <ClipboardCheck className="mr-2" size={20} />
                  Mulai Skrining Baru
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              
              <Link href="/chatbot">
                <Button className="text-lg px-8 py-3 w-full sm:w-auto bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 hover:from-teal-600 hover:via-cyan-600 hover:to-blue-600 text-white shadow-lg shadow-cyan-200 hover:shadow-cyan-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold">
                  <Sparkles className="mr-2 animate-pulse" size={20} />
                  Tanya MindAssist AI
                  <MessageSquare className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Grid: Hasil Terakhir & Riwayat */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Kartu Hasil Terakhir */}
          <div className="md:col-span-2 bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-lg shadow-emerald-900/5 flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                {isRedFlag ? <ShieldAlert size={24} /> : <Activity size={24} />}
              </div>
              <h3 className="text-lg font-semibold">Hasil Skrining Terakhir</h3>
            </div>
            
            {lastResult ? (
              <div className={`p-5 rounded-xl border ${
                isRedFlag ? 'bg-red-50/90 border-red-200' : 
                (lastResult.hasilKelas === 'K3' || lastResult.hasilKelas === 'K2') ? 'bg-amber-50/90 border-amber-200' : 
                'bg-emerald-50/90 border-emerald-200'
              }`}>
                <p className="text-sm text-gray-600 mb-1">Tingkat Indikasi:</p>
                
                <h4 className={`text-xl font-bold mb-2 ${
                  isRedFlag ? 'text-red-700' : 
                  (lastResult.hasilKelas === 'K3' || lastResult.hasilKelas === 'K2') ? 'text-amber-700' : 
                  'text-emerald-700'
                }`}>
                  {isRedFlag ? "Skrining Dihentikan (Tanda Bahaya)" :
                   lastResult.hasilKelas === "K3" ? "Burnout Tinggi" : 
                   lastResult.hasilKelas === "K2" ? "Burnout Sedang" : 
                   lastResult.hasilKelas === "K1" ? "Gejala Ringan" : "Tidak Terindikasi"}
                </h4>

                {isRedFlag ? (
                  <p className="text-sm text-red-600 font-medium mb-4">Sistem mendeteksi tanda bahaya. Segera cari bantuan profesional.</p>
                ) : (
                  <p className="text-sm text-gray-700">Tingkat Keyakinan (CF): <strong>{(lastResult.cfFinal * 100).toFixed(1)}%</strong></p>
                )}

                <div className="mt-5">
                  {isRedFlag ? (
                    <Link href="/bantuan">
                      <Button className="w-full sm:w-auto bg-white hover:bg-red-50 text-red-600 border-2 border-red-300 hover:border-red-500 shadow-sm hover:shadow-md hover:shadow-red-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold px-6 py-2.5">
                        <LifeBuoy className="mr-2 animate-pulse" size={18} />
                        Lihat Halaman Bantuan
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/hasil">
                      <Button className="w-full sm:w-auto bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold px-6 py-2.5">
                        <Activity className="mr-2 text-emerald-600" size={18} />
                        Lihat Detail Hasil
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center bg-gray-50/80 rounded-xl border border-dashed border-gray-200">
                <HeartPulse className="text-gray-400 mb-2" size={32} />
                <p className="text-gray-500 text-sm">Belum ada data skrining.</p>
              </div>
            )}
          </div>

          {/* Kartu Riwayat */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-lg shadow-emerald-900/5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><History size={24} /></div>
                <h3 className="text-lg font-semibold">Riwayat</h3>
              </div>
              <p className="text-sm text-gray-500 mb-4">Lihat catatan skrining sebelumnya.</p>
            </div>
            <Link href="/riwayat">
              <Button className="w-full bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold py-2.5">
                Lihat Riwayat <ArrowRight className="ml-2 text-emerald-600" size={18} />
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}