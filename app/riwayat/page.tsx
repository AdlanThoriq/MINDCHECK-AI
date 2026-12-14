"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Clock, ShieldAlert, AlertTriangle, CheckCircle, ArrowRight, LifeBuoy } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function HalamanRiwayat() {
  const [riwayat, setRiwayat] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("mindcheck_user");
    if (userData) {
      const user = JSON.parse(userData);
      const data = localStorage.getItem(`mindcheck_history_${user.email}`);
      if (data) {
        setRiwayat(JSON.parse(data));
      }
    }
    setIsLoaded(true);
  }, []);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] p-6 md:p-12 relative overflow-hidden">
      <AnimatedBackground />

      <div className="max-w-4xl mx-auto relative z-10">
        <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Kembali ke Dashboard
        </Link>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Riwayat Skrining</h1>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-white/60 shadow-lg shadow-emerald-900/5 overflow-hidden">
          {riwayat.length > 0 ? (
            riwayat.map((item, index) => {
              let iconColor = "bg-emerald-50 text-emerald-600";
              let IconComponent = CheckCircle;
              let textColor = "text-emerald-700";
              let subtitle = `Skor CF: ${(item.cfFinal * 100).toFixed(1)}%`;
              let judul = "Tidak Terindikasi";

              if (item.hasilKelas === "K1") {
                iconColor = "bg-emerald-50 text-emerald-600";
                IconComponent = Clock;
                textColor = "text-emerald-700";
                judul = "Gejala Ringan";
              } else if (item.hasilKelas === "K2") {
                iconColor = "bg-amber-50 text-amber-600";
                IconComponent = AlertTriangle;
                textColor = "text-amber-600";
                judul = "Burnout Sedang";
              } else if (item.hasilKelas === "K3") {
                iconColor = "bg-red-50 text-red-600";
                IconComponent = ShieldAlert;
                textColor = "text-red-600";
                judul = "Burnout Tinggi";
              } else if (item.hasilKelas === "RED_FLAG") {
                iconColor = "bg-red-50 text-red-600";
                IconComponent = ShieldAlert;
                textColor = "text-red-600";
                subtitle = "Butuh bantuan segera";
                judul = "Skrining Dihentikan (Tanda Bahaya)";
              }

              return (
                <div key={item.id || index} className="p-6 border-b border-gray-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/60 transition-colors last:border-b-0">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${iconColor} shadow-sm`}>
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <p className={`font-semibold ${textColor}`}>{judul}</p>
                      <p className="text-sm text-gray-500">{subtitle}</p>
                      <p className="text-xs text-gray-400 mt-1">{item.tanggal || "Tanggal tidak tersedia"}</p>
                    </div>
                  </div>

                  {/* Tombol aksi gaya outline senada Dashboard */}
                  {item.hasilKelas === "RED_FLAG" ? (
                    <Link href="/bantuan">
                      <Button className="w-full sm:w-auto bg-white hover:bg-red-50 text-red-600 border-2 border-red-300 hover:border-red-500 shadow-sm hover:shadow-md hover:shadow-red-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold">
                        <LifeBuoy className="mr-2" size={16} />
                        Lihat Bantuan
                      </Button>
                    </Link>
                  ) : (
                    <Link href={`/hasil?id=${item.id}`}>
                      <Button className="w-full sm:w-auto bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold">
                        Detail <ArrowRight className="ml-2" size={16} />
                      </Button>
                    </Link>
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center text-gray-500">
              Belum ada riwayat skrining yang tersimpan.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}