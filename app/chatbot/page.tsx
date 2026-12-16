"use client";

import { useState, FormEvent, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { Bot, ArrowLeft, Sparkles, Send, Lightbulb, ShieldCheck, Clock } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

interface ChatInputProps {
  input: string;
  setInput: (val: string) => void;
  handleSubmit: (e: FormEvent) => void;
  isLoading: boolean;
  centered?: boolean;
}

function ChatInput({ input, setInput, handleSubmit, isLoading, centered = false }: ChatInputProps) {
  return (
    <div className={`w-full ${centered ? "max-w-xl sm:max-w-2xl" : "max-w-2xl sm:max-w-3xl"} mx-auto px-3 sm:px-4 relative z-10`}>
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 rounded-2xl blur opacity-20 group-focus-within:opacity-50 transition duration-500"></div>
        
        <form
          onSubmit={handleSubmit}
          className="relative bg-white/95 backdrop-blur-xl border-2 border-emerald-100 rounded-2xl shadow-xl shadow-emerald-900/10 flex items-end sm:items-center gap-2 sm:gap-3 p-2.5 sm:p-3 focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-100/60 transition-all duration-300"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as unknown as FormEvent);
              }
            }}
            placeholder="Tanyakan sesuatu..."
            rows={centered ? 2 : 1}
            className="flex-1 px-2 py-1.5 sm:py-2 bg-transparent text-gray-900 placeholder-gray-400 text-[15px] sm:text-base resize-none focus:outline-none max-h-28 sm:max-h-32 overflow-y-auto"
          />

          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`p-2.5 sm:p-3 rounded-xl transition-all flex-shrink-0 flex items-center justify-center ${
              isLoading || !input.trim()
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow-lg shadow-emerald-200 active:scale-95"
            }`}
          >
            <Send size={17} />
          </button>
        </form>
      </div>
      
      <p className="text-center text-[10px] sm:text-[11px] text-gray-500 mt-2 sm:mt-3 flex items-center justify-center gap-1">
        <Sparkles size={11} className="text-emerald-500" />
        MindCheck Assistant bisa keliru. Hasil bukan diagnosis medis.
      </p>
    </div>
  );
}

const SARAN_PERTANYAAN = [
  "Apa itu burnout akademik?",
  "Bagaimana cara mengatasi stres kuliah?",
  "Apa bedanya lelah biasa dan burnout?",
  "Tips manajemen waktu belajar?",
];

// Teks otomatis saat datang dari halaman bantuan (Red Flag)
//const PESAN_DARI_BANTUAN = `Halo MindAssist, saya baru saja melakukan skrining dan sistem mendeteksi adanya tanda bahaya. Saya merasa sangat terpuruk dan butuh bantuan. Tolong bantu saya memahami apa yang sedang saya hadapi dan apa yang harus saya lakukan sekarang, termasuk langkah penanganan awal yang aman.`;
const PESAN_DARI_BANTUAN = `Halo MindAssist, saya baru saja menyelesaikan skrining burnout di MindCheck AI dan sistem menghentikan proses karena mendeteksi TANDA BAHAYA (red flag).

Secara spesifik, pada pertanyaan keselamatan saya menjawab "YA" untuk kondisi berikut:
1. Saya pernah memiliki pikiran untuk menyakiti diri sendiri atau merasa lebih baik tidak ada.
2. Saya merasa sangat putus asa sehingga sulit menjalankan aktivitas dasar (makan, tidur) selama 2 minggu terakhir.

Saat ini saya merasa sangat terpuruk, kewalahan, dan tidak tahu harus berbuat apa. Tolong bantu saya:
1. Menjelaskan apa yang sedang saya hadapi dan mengapa ini tergolong tanda bahaya.
2. Memberikan langkah penanganan awal yang aman dan bisa segera saya lakukan sekarang.
3. Mengarahkan saya ke bantuan profesional yang tepat (konselor kampus, psikolog, atau layanan darurat).
4. Menyarankan hal-hal yang sebaiknya saya hindari agar kondisi tidak memburuk.

Tolong jawab dengan empatik, jelas, dan berurutan.`;

function ChatbotContent() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const fromBantuan = searchParams.get("from") === "bantuan";

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });

  const isLoading = status === 'submitted' || status === 'streaming';
  const isEmpty = messages.length === 0;

  // Jika datang dari halaman bantuan, isi input otomatis dengan teks siap kirim
  useEffect(() => {
    if (fromBantuan) {
      setInput(PESAN_DARI_BANTUAN);
    }
  }, [fromBantuan]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!contentRef.current) return;

    const observer = new ResizeObserver(() => {
      if (isLoading) {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    });

    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, [isLoading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput("");
  };

  const handleSaranClick = (teks: string) => {
    if (isLoading) return;
    sendMessage({ text: teks });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0FDF4] via-[#FAFAFA] to-[#ECFEFF] flex flex-col relative overflow-hidden">
      <AnimatedBackground />

      {/* HEADER RESPONSIVE */}
      <header className="sticky top-0 z-20 bg-white/55 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/70 shadow-lg shadow-emerald-900/5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/10 to-transparent pointer-events-none" />

        <div className="max-w-3xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 relative z-10">
          <Link 
            href="/dashboard" 
            className="p-1.5 sm:p-2 rounded-xl bg-white/70 hover:bg-white text-gray-500 hover:text-emerald-600 border border-white/80 shadow-sm backdrop-blur-md transition-all"
          >
            <ArrowLeft size={18} />
          </Link>

          <div className="p-1.5 sm:p-2 bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-xl shadow-lg shadow-emerald-200 ring-2 ring-white/70">
            <Bot size={18} />
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-sm sm:text-base text-gray-900 leading-tight truncate">MindCheck Assistant</h1>
            <p className="text-[10px] sm:text-xs text-emerald-700 font-medium flex items-center gap-1.5 truncate">
              <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-emerald-500"></span>
              </span>
              Konselor virtual • 24/7
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 border border-white/80 text-[11px] font-semibold text-emerald-700 shadow-sm backdrop-blur-md">
            <ShieldCheck size={13} /> Privasi Aman
          </div>
        </div>
      </header>

      {/* KONDISI 1: Belum ada chat */}
      {isEmpty ? (
        <main className="flex-1 flex flex-col items-center justify-center px-3 sm:px-4 py-8 sm:py-12 relative z-10">
          <div className="max-w-xl sm:max-w-2xl w-full text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-2xl sm:rounded-3xl mb-4 sm:mb-5 shadow-xl shadow-emerald-200">
              <Sparkles size={30} className="sm:w-[38px] sm:h-[38px]" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 sm:mb-3 leading-tight">
              Ada yang ingin kamu <span className="text-emerald-600">ceritakan?</span> 💬
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-lg mx-auto leading-relaxed px-2">
              Tanyakan apa saja seputar burnout, stres kuliah, atau kesehatan mental. Aku di sini untuk mendengarkan.
            </p>
          </div>

          <div className="max-w-xl sm:max-w-2xl w-full mb-5 sm:mb-6">
            <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5 sm:mb-3 text-center flex items-center justify-center gap-1.5">
              <Lightbulb size={13} className="text-amber-500" /> Pertanyaan yang sering ditanyakan
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {SARAN_PERTANYAAN.map((saran, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSaranClick(saran)}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/80 backdrop-blur-md border border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50 text-[13px] sm:text-sm text-gray-700 hover:text-emerald-700 font-medium shadow-sm transition-all duration-200"
                >
                  {saran}
                </button>
              ))}
            </div>
          </div>

          <ChatInput 
            input={input} 
            setInput={setInput} 
            handleSubmit={handleSubmit} 
            isLoading={isLoading} 
            centered 
          />

          <div className="flex items-center gap-3 sm:gap-4 mt-6 sm:mt-8 text-[10px] sm:text-xs text-gray-400">
            <span className="flex items-center gap-1"><ShieldCheck size={11} /> Data terjaga</span>
            <span className="flex items-center gap-1"><Clock size={11} /> Respon cepat</span>
            <span className="flex items-center gap-1"><Sparkles size={11} /> Berbasis AI</span>
          </div>
        </main>
      ) : (
        /* KONDISI 2: Sudah ada chat */
        <>
          <main className="flex-1 overflow-y-auto relative z-10">
            <div ref={contentRef} className="max-w-2xl sm:max-w-3xl mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6 pb-36 sm:pb-40">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2 sm:gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center flex-shrink-0 mt-1 shadow-lg shadow-emerald-200 rotate-[-4deg]">
                      <Bot size={15} className="sm:w-[18px] sm:h-[18px]" />
                    </div>
                  )}

                  {m.role === 'user' ? (
                    <div className="relative max-w-[85%] sm:max-w-[80%] px-3.5 py-2.5 sm:px-4 sm:py-3 text-[13.5px] sm:text-sm leading-relaxed text-white bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl rounded-tr-md shadow-lg shadow-emerald-300/50 ring-1 ring-white/40 overflow-hidden">
                      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                      <span className="absolute -right-6 -top-6 w-16 h-16 bg-white/20 rounded-full blur-xl pointer-events-none" />
                      <div className="relative z-10">
                        {m.parts?.map((part, i) =>
                          part.type === 'text' ? (
                            <p key={i} className="whitespace-pre-wrap font-medium">
                              {part.text}
                            </p>
                          ) : null
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="relative max-w-[85%] sm:max-w-[80%] px-3.5 py-2.5 sm:px-4 sm:py-3 text-[13.5px] sm:text-sm leading-relaxed bg-white/95 backdrop-blur-xl border border-emerald-100/80 text-gray-800 rounded-2xl rounded-tl-sm shadow-xl shadow-emerald-900/5">
                      <span className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400" />
                      <div className="pl-2">
                        {m.parts?.map((part, i) =>
                          part.type === 'text' ? (
                            <p key={i} className="whitespace-pre-wrap">
                              {part.text}
                            </p>
                          ) : null
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 sm:gap-3 justify-start">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center flex-shrink-0 mt-1 shadow-lg shadow-emerald-200 rotate-[-4deg]">
                    <Bot size={15} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="relative bg-white/95 backdrop-blur-xl border border-emerald-100/80 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl rounded-tl-sm shadow-xl shadow-emerald-900/5">
                    <span className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400" />
                    <div className="flex items-center gap-1.5 pl-2">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </main>

          <div className="sticky bottom-0 bg-gradient-to-t from-[#F0FDF4] via-[#FAFAFA]/95 to-transparent pt-3 pb-4 sm:pt-4 sm:pb-6 z-20">
            <ChatInput 
              input={input} 
              setInput={setInput} 
              handleSubmit={handleSubmit} 
              isLoading={isLoading} 
            />
          </div>
        </>
      )}
    </div>
  );
}

// Bungkus dengan Suspense karena menggunakan useSearchParams
export default function HalamanChatbot() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Memuat...</div>}>
      <ChatbotContent />
    </Suspense>
  );
}