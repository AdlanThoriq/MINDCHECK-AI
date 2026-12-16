import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, HeartPulse, BrainCircuit, Activity, ArrowRight, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen text-gray-800 relative overflow-hidden bg-gradient-to-br from-[#F0FDF4] via-[#FAFAFA] to-[#ECFEFF]">
      
      {/* GAMBAR BACKGROUND */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/bg-hero.png')",
          backgroundSize: "contain",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-white/95 via-white/70 to-white/40" />

      {/* BLOB ANIMASI */}
      <AnimatedBackground />

      {/* KONTEN UTAMA */}
      <div className="relative z-10">
        
        {/* Navbar */}
        <nav className="flex items-center justify-between p-6 max-w-6xl mx-auto">
          <Link
            href="/"
            className="flex items-center gap-2 text-emerald-600 font-bold text-2xl hover:opacity-90 transition-opacity"
          >
            <img
              src="/logo-mindcheck.png"
              alt="Logo MindCheck AI"
              className="w-9 h-9 object-contain"
            />
            <span>MindCheck AI</span>
          </Link>
          <div>
            <Link href="/login">
              <Button className="bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-300 hover:border-emerald-500 shadow-sm hover:shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold">
                Masuk / Daftar
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="max-w-4xl mx-auto px-6 pt-16 pb-24 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 backdrop-blur-sm text-emerald-800 text-sm font-medium border border-emerald-200/60 shadow-sm">
            <ShieldCheck size={18} />
            <span>Privasi Terjamin & Bukan Diagnosis Medis</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight drop-shadow-sm">
            Kenali Tanda <span className="text-emerald-600">Burnout</span> Akademikmu Lebih Dini.
          </h1>
          
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            MindCheck AI membantu mahasiswa mengenali indikasi burnout melalui kuesioner terstruktur, penalaran berbasis aturan (<em>Forward Chaining</em>), dan <em>Certainty Factor</em>. Hasil dilengkapi penjelasan dan rekomendasi tindak lanjut — tanpa menggantikan peran profesional.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link href="/login">
              <Button className="text-lg px-8 py-4 w-full sm:w-auto bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold">
                Mulai Skrining Sekarang <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </main>

        {/* Fitur Section */}
        <section className="bg-white/70 backdrop-blur-md py-20 border-t border-white/60">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900">Bagaimana Sistem Ini Bekerja?</h2>
              <p className="text-gray-500 mt-2">Empat pilar utama dalam proses skrining MindCheck AI.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg shadow-emerald-900/5 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <HeartPulse size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Kuesioner</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Menjawab 18 butir pernyataan untuk mengukur kelelahan, sinisme, dan efikasi.</p>
              </div>
              
              <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg shadow-emerald-900/5 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <BrainCircuit size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Penalar Pakar</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Sistem memproses jawabanmu dengan Forward Chaining dan Certainty Factor.</p>
              </div>

              <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg shadow-emerald-900/5 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Activity size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Hasil Transparan</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Hasil skrining dilengkapi penjelasan aturan dan rekomendasi tindak lanjut.</p>
              </div>

              <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg shadow-emerald-900/5 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center">
                <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                  <MessageSquare size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">4. MindAssist AI</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Tanya jawab interaktif seputar gejala burnout dan tips penanganannya.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900/95 backdrop-blur-md text-gray-400 py-8 text-center text-sm">
          <p>&copy; 2026 MindCheck AI - Proyek Mata Kuliah Kecerdasan Buatan.</p>
          <p className="mt-1">Universitas Bhayangkara Jakarta Raya.</p>
        </footer>
      </div>
    </div>
  );
}