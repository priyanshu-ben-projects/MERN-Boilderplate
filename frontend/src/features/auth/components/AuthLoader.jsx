export default function AuthLoader({ message = "Checking authentication..." }) {
  return (
    <main
      role="status"
      aria-live="polite"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-emerald-50/60 to-cyan-50 px-4"
    >
      <div className="w-full max-w-sm bg-white/90 backdrop-blur-sm border border-teal-100 rounded-2xl shadow-xl shadow-teal-900/5 p-8 flex flex-col items-center text-center">
        
        {/* Spinner */}
        <div className="relative flex h-14 w-14 items-center justify-center mb-5">
          <div className="absolute inset-0 rounded-full border-4 border-teal-100" />
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-transparent border-t-teal-600 border-r-emerald-500" />
          <div className="absolute h-3 w-3 rounded-full bg-teal-600/80 animate-pulse" />
        </div>

        <p className="text-base font-semibold text-slate-800">
          {message}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          This will only take a moment
        </p>
      </div>
    </main>
  );
}