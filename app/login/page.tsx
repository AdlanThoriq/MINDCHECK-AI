"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function HalamanLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const finalEmail = username.includes("@") ? username : `${username.trim()}@gmail.com`;
      const nama = username.split("@")[0];
      
      localStorage.setItem("mindcheck_user", JSON.stringify({ email: finalEmail, nama }));
      
      setIsLoading(false); 
      
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-md w-full bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg shadow-emerald-900/5">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
            <BrainCircuit size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Masuk ke MindCheck AI</h1>
          <p className="text-gray-500 mt-2 text-sm">Silakan masuk untuk memulai skrining dan melihat riwayat Anda.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Email</label>
            <div className="relative flex items-center">
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="mahasiswa"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all pr-28 bg-white/90"
              />
              <div className="absolute right-4 text-gray-400 font-medium pointer-events-none">
                @gmail.com
              </div>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full py-2.5 text-lg mt-2 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold" 
            isLoading={isLoading}
          >
            Masuk
          </Button>
        </form>
        
        {/* Kotak info sekarang hijau zamrud */}
        <div className="mt-8 p-3 bg-emerald-50/80 backdrop-blur-sm text-emerald-700 text-xs rounded-lg text-center border border-emerald-200">
          <strong>Note:</strong> Cukup ketik nama Anda (misal: Dexter). Sistem akan otomatis mendaftarkan email <strong>dexter@gmail.com</strong> untuk simulasi login.
        </div>

      </div>
    </div>
  );
}