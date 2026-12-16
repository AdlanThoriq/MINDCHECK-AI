import { Button } from "@/components/ui/Button";
import { HeartHandshake, PhoneCall, ArrowLeft, Sparkles, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function HalamanBantuan() {
  const noWhatsApp = "6285156410912";
  
  const pesanOtomatis = encodeURIComponent(
    "Halo Konselor Kampus, saya baru saja melakukan skrining di MindCheck AI dan sistem mendeteksi adanya tanda bahaya. Saya butuh bantuan dan ingin berkonsultasi."
  );

  const linkWhatsApp = `https://wa.me/${noWhatsApp}?text=${pesanOtomatis}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-rose-50 to-red-100 p-6 flex items-center justify-center relative overflow-hidden">
      
      {/* Background Animasi Khusus Merah */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-200/50 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] bg-rose-200/40 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s", animationDuration: "7s" }}
        />
        <div
          className="absolute -bottom-24 left-1/3 w-80 h-80 bg-pink-200/40 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "3s", animationDuration: "9s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(#ef4444 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-2xl w-full bg-white/85 backdrop-blur-md rounded-3xl p-8 shadow-2xl shadow-red-900/10 border border-white/70 text-center">
        
        {/* Ikon dengan efek denyut halus */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 text-red-600 mb-6 shadow-inner animate-pulse">
          <HeartHandshake size={40} />
        </div>
        
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Kami peduli dengan keselamatan Anda.
        </h1>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          Berdasarkan jawaban Anda, sistem mendeteksi adanya tanda bahaya. Sebagai langkah yang aman, sistem menghentikan proses skrining burnout.
          <br /><br />
          <strong className="text-red-700">Anda tidak sendirian.</strong> Mohon segera hubungi layanan profesional untuk mendapatkan dukungan.
        </p>

        <div className="space-y-3">
          {/* Tombol WhatsApp dengan gradasi merah menyala */}
          <a href={linkWhatsApp} target="_blank" rel="noopener noreferrer" className="block w-full">
            <Button className="w-full py-4 text-lg bg-gradient-to-r from-red-500 via-rose-500 to-red-600 hover:from-red-600 hover:via-rose-600 hover:to-red-700 text-white shadow-lg shadow-red-200 hover:shadow-red-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold">
              <PhoneCall className="mr-2 animate-bounce" size={20} /> Hubungi Konselor via WhatsApp
            </Button>
          </a>

          {/* Tombol Opsi Tanya MindAssist - mengirim parameter from=bantuan */}
          <Link href="/chatbot?from=bantuan" className="block w-full">
            <Button className="w-full py-4 text-lg bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-200 hover:border-emerald-400 shadow-sm hover:shadow-md transition-all duration-200 font-semibold">
              <Sparkles className="mr-2" size={18} />
              Tanya MindAssist AI
              <MessageSquare className="ml-2" size={18} />
            </Button>
          </Link>
          
          {/* Tombol Kembali bergaya outline merah lembut */}
          <Link href="/dashboard" className="block w-full">
            <Button className="w-full py-4 text-lg bg-white hover:bg-red-50 text-red-600 border-2 border-red-200 hover:border-red-400 shadow-sm hover:shadow-md transition-all duration-200 font-semibold">
              <ArrowLeft className="mr-2" size={18} />
              Kembali ke Dashboard
            </Button>
          </Link>
        </div>

        {/* Catatan kecil */}
        <p className="text-xs text-gray-400 mt-6">
          Jika ini kondisi darurat, segera hubungi layanan gawat darurat terdekat atau konselor kampus. 🚨
        </p>
      </div>
    </div>
  );
}