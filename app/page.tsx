import { auth, signIn } from "@/auth";
import DashboardClient from "./dashboard-client";
import Link from "next/link";

export default async function HomePage() {
  const session = await auth();

  if (session) {
    return <DashboardClient session={session} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#070913] via-[#05060a] to-[#0a0815] text-gray-200 font-sans flex flex-col justify-between relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" style={{ animationDelay: "-3s" }} />

      {/* Header */}
      <header className="border-b border-white/[0.05] bg-[#07080f]/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-black shadow-[0_4px_12px_rgba(59,130,246,0.25)] animate-scale-up">
              A
            </div>
            <div>
              <h2 className="font-extrabold text-white tracking-wide text-sm leading-tight">APEX UNIVERSITY</h2>
              <span className="text-[10px] text-blue-400 font-semibold tracking-wider uppercase">Portal Gateway</span>
            </div>
          </div>
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-xs font-bold text-white shadow-lg shadow-blue-500/15 hover:shadow-blue-500/25 active:scale-[0.98] transition-all cursor-pointer"
          >
            Access Portal
          </Link>
        </div>
      </header>

      {/* Main Landing / CTA */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-16 flex flex-col justify-center items-center text-center gap-8 relative z-10">
        
        {/* Glow Tag */}
        <span className="px-4 py-1.5 rounded-full border border-blue-500/25 bg-blue-500/5 text-xs text-blue-400 font-bold tracking-wider uppercase animate-fade-in">
          University Information Services
        </span>

        {/* Big Hero Heading */}
        <div className="flex flex-col gap-3 max-w-2xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
            Elevate Your <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">Academic Journey</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-2">
            Welcome to Apex University's unified student service portal. Log in with your university credentials to view schedules, check financial statements, and track your attendance.
          </p>
        </div>

        {/* Landing Card Panel */}
        <div className="w-full max-w-xl p-8 rounded-3xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl shadow-2xl relative overflow-hidden animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <div className="absolute top-0 right-0 w-[30%] h-full bg-gradient-to-l from-blue-500/5 to-transparent pointer-events-none" />
          
          <h3 className="font-extrabold text-white text-md">Authorized Entry Point</h3>
          <p className="text-xs text-gray-500 mt-1 mb-8">Access restricted to registered students, faculty, and administrative staff.</p>

          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/" });
            }}
            className="w-full"
          >
            <button
              type="submit"
              className="group w-full flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 active:scale-[0.98] transition-all cursor-pointer"
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#FFFFFF" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#FFFFFF" fillOpacity="0.8" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FFFFFF" fillOpacity="0.8" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#FFFFFF" fillOpacity="0.8" />
              </svg>
              <span>Continue with Google Account</span>
            </button>
          </form>
        </div>

        {/* Feature Grid Quick Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          {[
            { label: "Schedules", desc: "Real-time timetables" },
            { label: "Attendance", desc: "Automated tracking" },
            { label: "Ledgers", desc: "Online payments" },
            { label: "Credentials", desc: "Single sign-on entry" },
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.01]">
              <h4 className="text-xs font-bold text-white">{item.label}</h4>
              <p className="text-[10px] text-gray-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] bg-[#07080f]/20 px-6 py-6 text-center text-[10px] text-gray-600">
        <p>© 2026 Apex University. Secure portal driven by Next.js, Auth.js & Prisma.</p>
      </footer>
    </div>
  );
}