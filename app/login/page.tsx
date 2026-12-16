"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { UserCheck, Trash2, LogIn, X, Check, Lock, UserPlus, AlertCircle } from "lucide-react";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import Link from "next/link";

interface UserData {
  nama: string;
  email: string;
  password: string;
}

export default function HalamanLogin() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [savedAccounts, setSavedAccounts] = useState<string[]>([]);
  const [confirmAccount, setConfirmAccount] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const currentUser = localStorage.getItem("mindcheck_user");
    if (currentUser) {
      router.push("/dashboard");
      return;
    }

    setMode("login");
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setRememberMe(false);
    setErrorMsg("");
    setNotice("");

    const saved = localStorage.getItem("mindcheck_saved_accounts");
    if (saved) {
      setSavedAccounts(JSON.parse(saved));
    }
  }, [router]);

  const getRegisteredUsers = (): UserData[] => {
    const data = localStorage.getItem("mindcheck_registered_users");
    return data ? JSON.parse(data) : [];
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;

    if (val.includes("@")) {
      setNotice("Cukup ketik nama saja, @gmail.com sudah otomatis.");
      val = val.split("@")[0];
      setTimeout(() => setNotice(""), 3000);
    }

    val = val.replace(/[^a-zA-Z0-9._-]/g, "");
    setUsername(val);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!username.trim() || !password.trim()) return;

    setIsLoading(true);

    setTimeout(() => {
      const nama = username.trim();
      const finalEmail = `${nama}@gmail.com`;
      const users = getRegisteredUsers();

      if (mode === "register") {
        if (password.length < 4) {
          setErrorMsg("Password minimal 4 karakter.");
          setIsLoading(false);
          return;
        }
        if (password !== confirmPassword) {
          setErrorMsg("Konfirmasi password tidak cocok.");
          setIsLoading(false);
          return;
        }
        if (users.find((u) => u.email === finalEmail)) {
          setErrorMsg("Email sudah terdaftar. Silakan login.");
          setIsLoading(false);
          return;
        }

        const newUser: UserData = { nama, email: finalEmail, password };
        localStorage.setItem("mindcheck_registered_users", JSON.stringify([...users, newUser]));
        localStorage.setItem("mindcheck_user", JSON.stringify({ email: finalEmail, nama }));

        if (rememberMe) {
          const updated = [nama, ...savedAccounts.filter((a) => a !== nama)].slice(0, 5);
          localStorage.setItem("mindcheck_saved_accounts", JSON.stringify(updated));
        }

        setIsLoading(false);
        router.push("/dashboard");
      } else {
        const found = users.find((u) => u.email === finalEmail && u.password === password);
        if (!found) {
          setErrorMsg("Email atau password salah. Belum punya akun? Silakan daftar.");
          setIsLoading(false);
          return;
        }

        localStorage.setItem("mindcheck_user", JSON.stringify({ email: found.email, nama: found.nama }));

        if (rememberMe) {
          const updated = [found.nama, ...savedAccounts.filter((a) => a !== found.nama)].slice(0, 5);
          localStorage.setItem("mindcheck_saved_accounts", JSON.stringify(updated));
        }

        setIsLoading(false);
        router.push("/dashboard");
      }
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
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 relative overflow-hidden">
      <AnimatedBackground />

      {confirmAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-7 max-w-sm w-full shadow-2xl border border-white/70">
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
              Anda akan masuk ke akun <strong className="text-emerald-700">{confirmAccount}@gmail.com</strong>.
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
                className="flex-1 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:via-green-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-200 border-0 font-semibold"
              >
                <LogIn size={16} className="mr-2" /> Masuk
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-md w-full bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg shadow-emerald-900/5">
        
        <div className="text-center mb-6">
          {/* LOGO BARU: logo-mindcheck2.png, bisa diklik ke halaman utama */}
          <Link
            href="/"
            title="Kembali ke Halaman Utama"
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 mb-4 shadow-sm hover:bg-emerald-200 hover:scale-105 active:scale-95 transition-all duration-200 overflow-hidden"
          >
            <img
              src="/logo-mindcheck2.png"
              alt="Logo MindCheck AI"
              className="w-20 h-20 object-contain scale-110"
            />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {mode === "login" ? "Masuk ke MindCheck AI" : "Daftar Akun MindCheck AI"}
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            {mode === "login" 
              ? "Silakan masuk untuk memulai skrining dan melihat riwayat Anda." 
              : "Buat akun baru untuk menyimpan riwayat skrining Anda."}
          </p>
        </div>

        <div className="flex p-1 bg-emerald-50 rounded-xl mb-6 border border-emerald-100">
          <button
            type="button"
            onClick={() => { setMode("login"); setErrorMsg(""); }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              mode === "login" 
                ? "bg-white text-emerald-700 shadow-sm" 
                : "text-emerald-600/70 hover:text-emerald-700"
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => { setMode("register"); setErrorMsg(""); }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              mode === "register" 
                ? "bg-white text-emerald-700 shadow-sm" 
                : "text-emerald-600/70 hover:text-emerald-700"
            }`}
          >
            Daftar
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs text-center">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
            <div className="relative flex items-center">
              <UserCheck size={16} className="absolute left-3 text-gray-400" />
              <input 
                type="text" 
                required
                autoComplete="off"
                value={username}
                onChange={handleUsernameChange}
                placeholder="mahasiswa"
                className="w-full pl-9 pr-28 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white/90"
              />
              <div className="absolute right-4 text-gray-400 font-medium pointer-events-none text-sm">
                @gmail.com
              </div>
            </div>
            {notice && (
              <p className="mt-1.5 text-xs text-amber-600 flex items-center gap-1">
                <AlertCircle size={12} /> {notice}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative flex items-center">
              <Lock size={16} className="absolute left-3 text-gray-400" />
              <input 
                type="password" 
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 4 karakter"
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white/90"
              />
            </div>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
              <div className="relative flex items-center">
                <Lock size={16} className="absolute left-3 text-gray-400" />
                <input 
                  type="password" 
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white/90"
                />
              </div>
            </div>
          )}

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
            {mode === "login" ? "Masuk" : <><UserPlus size={18} className="mr-2" /> Daftar Sekarang</>}
          </Button>
        </form>

        {savedAccounts.length > 0 && mode === "login" && (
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
          <strong>Note:</strong> Akun disimpan di browser ini (mode demo). Password minimal 4 karakter.
        </div>

      </div>
    </div>
  );
}