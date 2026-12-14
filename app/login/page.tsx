"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { BrainCircuit, UserCheck, Trash2, LogIn, X, Check } from "lucide-react";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function HalamanLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [savedAccounts, setSavedAccounts] = useState<string[]>([]);
  const [confirmAccount, setConfirmAccount] = useState<string | null>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("mindcheck_user");
    if (currentUser) {
      router.push("/dashboard");
      return;
    }

    const saved = localStorage.getItem("mindcheck_saved_accounts");
    if (saved) {
      const accounts = JSON.parse(saved);
      setSavedAccounts(accounts);
      if (accounts.length > 0) {
        setUsername(accounts[0]);
      }
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const finalEmail = username.includes("@") ? username : `${username.trim()}@gmail.com`;
      const nama = username.split("@")[0];
      
      localStorage.setItem("mindcheck_user", JSON.stringify({ email: finalEmail, nama }));

      if (rememberMe) {
        const existing = localStorage.getItem("mindcheck_saved_accounts");
        const accounts: string[] = existing ? JSON.parse(existing) : [];
        const updated = [nama, ...accounts.filter((a) => a !== nama)].slice(0, 5);
        localStorage.setItem("mindcheck_saved_accounts", JSON.stringify(updated));
      }
      
      setIsLoading(false); 
      
      router.push("/dashboard");
    }, 800);
  };

  const handleQuickLogin = (nama: string) => {
    setConfirmAccount(nama);
  };

  const handleConfirmLogin = () => {
    if (!confirmAccount) return;
    const finalEmail = `${confirmAccount}@gmail.com`;
    localStorage.setItem("mindcheck_user", JSON.stringify({ email: finalEmail, nama: confirmAccount }));
    setConfirmAccount(null);
    router.push("/dashboard");
  };

  const handleClearAccounts = () => {
    localStorage.removeItem("mindcheck_saved_accounts");
    setSavedAccounts([]);
    setUsername("");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 relative overflow-hidden">
      <AnimatedBackground />

      {/* POPUP KONFIRMASI LOGIN */}
      {confirmAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-7 max-w-sm w-full shadow-2xl border border-white/70 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                <LogIn size={28} />
              </div>
              <button
                onClick={() => setConfirmAccount(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            
            <h2 className="text-xl font-bold text-gray-900 mb-2">Login sebagai {confirmAccount}?</h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Anda akan masuk ke akun <strong className="text-emerald-700">{confirmAccount}@gmail.com</strong>. Pastikan ini akun yang benar.
            </p>

            <div className="flex gap-3">
              <Button
                onClick={() => setConfirmAccount(null)}
                className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200 hover:border-gray-300 shadow-sm transition-all font-semibold"
              >
                Batal
              </Button>
              <Button
                onClick={handleConfirmLogin}
                className="flex-1 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold"
              >
                <LogIn size={16} className="mr-2" /> Masuk
              </Button>
            </div>
          </div>
        </div>
      )}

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

          {/* CHECKBOX "INGAT SAYA" DENGAN NUANSA HIJAU */}
          <label 
            htmlFor="remember" 
            className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 hover:bg-emerald-50 cursor-pointer select-none transition-colors group"
          >
            <div className="relative flex items-center justify-center">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="peer sr-only"
              />
              <div className="w-5 h-5 rounded-md border-2 border-emerald-300 bg-white peer-checked:bg-gradient-to-br peer-checked:from-emerald-500 peer-checked:to-teal-500 peer-checked:border-emerald-500 transition-all flex items-center justify-center shadow-sm group-hover:border-emerald-400">
                {rememberMe && <Check size={14} className="text-white stroke-[3]" />}
              </div>
            </div>
            <span className="text-sm text-emerald-800 font-medium">
              Ingat saya di perangkat ini
            </span>
          </label>
          
          <Button 
            type="submit" 
            className="w-full py-2.5 text-lg mt-2 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all duration-200 border-0 font-semibold" 
            isLoading={isLoading}
          >
            Masuk
          </Button>
        </form>

        {savedAccounts.length > 0 && (
          <div className="mt-6 pt-5 border-t border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <UserCheck size={14} className="text-emerald-600" /> Akun tersimpan
              </p>
              <button
                type="button"
                onClick={handleClearAccounts}
                className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors"
              >
                <Trash2 size={12} /> Hapus
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {savedAccounts.map((akun, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleQuickLogin(akun)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-sm text-emerald-700 font-medium transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  {akun}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-8 p-3 bg-emerald-50/80 backdrop-blur-sm text-emerald-700 text-xs rounded-lg text-center border border-emerald-200">
          <strong>Note:</strong> Cukup ketik nama Anda (misal: Dexter). Sistem akan otomatis mendaftarkan email <strong>dexter@gmail.com</strong> untuk simulasi login.
        </div>

      </div>
    </div>
  );
}