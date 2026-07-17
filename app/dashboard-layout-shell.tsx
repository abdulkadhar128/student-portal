"use client";

import React, { useState, useEffect } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardLayoutShellProps {
  children: React.ReactNode;
  session: any;
  activeItem: string;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  title?: string;
  subtitle?: string;
}

export default function DashboardLayoutShell({
  children,
  session,
  activeItem,
  searchQuery = "",
  setSearchQuery,
  title = "Dashboard",
  subtitle = "Manage, monitor, and configure your student information.",
}: DashboardLayoutShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const profileName = session?.user?.name || "Alex Mercer";
  const profileImage = session?.user?.image || "";

  // System Notifications
  const [notifications, setNotifications] = useState([
    { id: "1", text: "Final grades for Software Architecture (CS-302) are released.", read: false, time: "2 hours ago" },
    { id: "2", text: "New invoice generated for Semester 6 Lab Fees.", read: false, time: "1 day ago" },
    { id: "3", text: "Attendance warning: Calculus III is close to the 85% limit.", read: true, time: "3 days ago" },
  ]);

  // Toast auto-clear
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    triggerToast("All notifications marked as read");
  };

  const navItems = [
    {
      id: "dashboard",
      href: "/?tab=dashboard",
      label: "Dashboard",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
        </svg>
      ),
    },
    {
      id: "students",
      href: "/dashboard/students",
      label: "Student Registry",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
    },
    {
      id: "academic",
      href: "/?tab=academic",
      label: "Academic Records",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      id: "attendance",
      href: "/?tab=attendance",
      label: "Attendance",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: "finance",
      href: "/?tab=finance",
      label: "Financial Portal",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      id: "profile",
      href: "/?tab=profile",
      label: "Profile",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      id: "settings",
      href: "/?tab=settings",
      label: "Settings",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#06070a] text-gray-200 font-sans flex flex-col md:flex-row relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 bg-blue-600/90 text-white px-5 py-3.5 rounded-xl border border-blue-400/30 shadow-[0_8px_32px_rgba(59,130,246,0.3)] backdrop-blur-md transition-all duration-300">
          <svg className="h-5 w-5 text-blue-200 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Background Decorative Glimmer */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#3b82f6]/5 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#8b5cf6]/5 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: "-4s" }} />

      {/* MOBILE HEADER */}
      <header className="md:hidden w-full glass-panel sticky top-0 z-40 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-black shadow-[0_4px_12px_rgba(59,130,246,0.3)]">
            A
          </div>
          <span className="font-extrabold text-white tracking-wide text-md">APEX PORTAL</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.02] text-gray-300 hover:text-white"
        >
          {isMobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </header>

      {/* SIDEBAR NAVIGATION */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 glass-panel border-r border-white/[0.06] p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out md:sticky md:translate-x-0
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        ${isMobileMenuOpen ? "top-16" : "top-0"}
        md:top-0 md:h-screen
      `}>
        <div className="flex flex-col gap-8">
          {/* Logo Section */}
          <div className="hidden md:flex items-center gap-3 py-2 border-b border-white/[0.05]">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-black shadow-[0_4px_12px_rgba(59,130,246,0.3)]">
              A
            </div>
            <div>
              <h2 className="font-extrabold text-white tracking-wide text-sm">APEX UNIVERSITY</h2>
              <span className="text-[10px] text-blue-400 font-semibold tracking-wider uppercase">Student Hub</span>
            </div>
          </div>

          {/* Quick Profile Widget */}
          <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01] flex items-center gap-3">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Avatar"
                className="h-10 w-10 rounded-full border border-blue-500/30 object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400 text-sm">
                {profileName[0]}
              </div>
            )}
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">{profileName}</h4>
              <p className="text-[10px] text-gray-400 truncate">ID: STU-2026-8843</p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeItem === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer
                    ${isActive 
                      ? "bg-gradient-to-r from-blue-500/15 to-purple-500/10 border-l-4 border-blue-500 text-white shadow-sm" 
                      : "text-gray-400 hover:text-white hover:bg-white/[0.03]"
                    }
                  `}
                >
                  <span className={isActive ? "text-blue-400" : "text-gray-500"}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer - Sign Out */}
        <div className="pt-6 border-t border-white/[0.05]">
          <button
            onClick={async () => {
              await signOut({ callbackUrl: "/login" });
            }}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 cursor-pointer"
          >
            <svg className="h-5 w-5 text-gray-500 group-hover:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <main className="flex-1 min-h-screen px-6 py-8 flex flex-col gap-8 md:max-w-6xl md:mx-auto w-full z-10">
        {/* TOP BAR / PANEL HEADER */}
        <section className="flex justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight uppercase">
              {title}
            </h1>
            <p className="text-xs text-gray-400">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            {setSearchQuery && (
              <div className="relative hidden sm:block">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 xl:w-60 pl-10 pr-4 py-2 text-xs rounded-xl glass-input"
                />
              </div>
            )}

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 rounded-xl border border-white/[0.06] bg-white/[0.01] text-gray-300 hover:text-white hover:bg-white/[0.04] transition-all relative cursor-pointer"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {notifications.some((n) => !n.read) && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-500" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-white/[0.08] bg-[#0d101d]/95 backdrop-blur-xl p-4 shadow-2xl z-50 animate-fade-in">
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/[0.05]">
                    <h3 className="font-bold text-xs text-white">Notifications</h3>
                    <button
                      onClick={markAllAsRead}
                      className="text-[10px] text-blue-400 font-semibold hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-xl border text-[11px] leading-relaxed transition-all
                          ${n.read 
                            ? "bg-white/[0.01] border-white/[0.03] text-gray-400" 
                            : "bg-blue-500/5 border-blue-500/10 text-white font-medium"
                          }
                        `}
                      >
                        <p>{n.text}</p>
                        <span className="text-[9px] text-gray-500 block mt-1">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Content Children */}
        {children}
      </main>
    </div>
  );
}
