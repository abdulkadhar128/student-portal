import { auth, signOut } from "@/auth";
import Link from "next/link";
import Image from "next/image";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0c0f1d] via-[#07080e] to-[#040508] text-gray-200 font-sans flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-white/[0.08] bg-white/[0.01] backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-blue-400 font-bold">
              S
            </div>
            <span className="font-bold text-lg text-white tracking-wide">Student Portal</span>
          </div>

          <nav>
            {session ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2.5">
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name || "User Avatar"}
                      width={32}
                      height={32}
                      className="rounded-full border border-white/[0.1]"
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-semibold text-sm">
                      {session.user?.name?.[0] || session.user?.email?.[0]?.toUpperCase() || "U"}
                    </div>
                  )}
                  <span className="hidden sm:inline text-sm font-medium text-gray-300">
                    {session.user?.name || session.user?.email}
                  </span>
                </div>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/login" });
                  }}
                >
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-xs font-semibold text-gray-300 hover:text-white hover:bg-white/[0.07] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </form>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-xs font-semibold text-white active:scale-[0.98] transition-all duration-200"
              >
                Sign In
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12 flex flex-col justify-center">
        {session ? (
          <div>
            {/* Logged In Dashboard */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl mb-8">
              <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-blue-500/5 blur-[80px]" />
              <div className="relative">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                  Welcome back, {session.user?.name || "Student"}!
                </h1>
                <p className="text-gray-400 text-sm max-w-xl">
                  You are successfully authenticated and have full access to the student dashboard, resources, and registry.
                </p>
              </div>
            </div>

            {/* Grid of features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Academic Records",
                  desc: "View your course schedules, registered classes, and final grades.",
                  icon: (
                    <svg className="h-6 w-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  ),
                },
                {
                  title: "Financial Portal",
                  desc: "Check your outstanding fees, tuition receipts, and scholarship grants.",
                  icon: (
                    <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  ),
                },
                {
                  title: "Profile & Settings",
                  desc: "Manage your contact details, emergency contacts, and notifications.",
                  icon: (
                    <svg className="h-6 w-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.01] p-6 shadow-sm hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Logged Out / Call to Action */
          <div className="relative max-w-2xl mx-auto text-center overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-xl">
            <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-blue-500/5 blur-[80px]" />
            <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-indigo-500/5 blur-[80px]" />

            <div className="relative">
              <h1 className="text-4xl font-extrabold text-white tracking-tight mb-4">
                Secure Student Portal
              </h1>
              <p className="text-gray-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
                Welcome to the official student services system. Please log in with your authorized student credentials to continue.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                Sign In with Google
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-white/[0.01] px-6 py-6 text-center text-xs text-gray-500">
        <p>© 2026 Student Portal Services. Built with Next.js, Auth.js & Prisma.</p>
      </footer>
    </div>
  );
}