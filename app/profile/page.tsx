"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Mail, Shield, LogOut } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

export default function HalamanProfil() {
  const router = useRouter();
  const [user, setUser] = useState<{ nama: string; email: string } | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("mindcheck_user");
    if (!userData) {
      router.push("/login");
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("mindcheck_user");
    if (user) {
      localStorage.removeItem(`mindcheck_result_${user.email}`);
    }
    router.push("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] p-6 md:p-12 flex justify-center relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-xl w-full">
        <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Kembali ke Dashboard
        </Link>
        
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg shadow-emerald-900/5">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl font-bold uppercase shadow-sm">
              {user.nama.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 capitalize">{user.nama}</h1>
              <p className="text-gray-500 text-sm">Mahasiswa</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="flex items-center text-sm font-medium text-gray-500 mb-1">
                <Mail size={16} className="mr-2" /> Alamat Email
              </label>
              <div className="p-3 bg-white/70 rounded-lg border border-gray-200 text-gray-800">
                {user.email}
              </div>
            </div>

            <div>
              <label className="flex items-center text-sm font-medium text-gray-500 mb-1">
                <Shield size={16} className="mr-2" /> Status Akun
              </label>
              <div className="p-3 bg-emerald-50/80 text-emerald-700 rounded-lg border border-emerald-200 flex items-center text-sm font-medium">
                Terverifikasi (Mode Demo)
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <Button 
                onClick={handleLogout} 
                className="w-full bg-white hover:bg-red-50 text-red-600 border-2 border-red-300 hover:border-red-500 shadow-sm hover:shadow-md hover:shadow-red-100 hover:-translate-y-0.5 transition-all duration-200 font-semibold"
              >
                <LogOut size={18} className="mr-2" /> Keluar dari Akun
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}