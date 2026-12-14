export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob Gradasi Bergerak */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] bg-teal-200/30 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s", animationDuration: "7s" }}
      />
      <div
        className="absolute -bottom-24 left-1/3 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "3s", animationDuration: "9s" }}
      />

      {/* Pola Grid Halus */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(#10b981 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Partikel Mengambang */}
      <div
        className="absolute top-20 left-1/4 w-2 h-2 bg-emerald-400/40 rounded-full animate-bounce"
        style={{ animationDuration: "4s" }}
      />
      <div
        className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-teal-400/40 rounded-full animate-bounce"
        style={{ animationDelay: "1s", animationDuration: "5s" }}
      />
      <div
        className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-cyan-400/30 rounded-full animate-bounce"
        style={{ animationDelay: "2s", animationDuration: "6s" }}
      />
    </div>
  );
}