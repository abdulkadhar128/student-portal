"use client";

import React, { useState, useEffect } from "react";
import { signOut } from "next-auth/react";

interface SessionUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

interface DashboardClientProps {
  session: {
    user?: SessionUser;
  } | null;
}

// Interfaces for mock data
interface Course {
  code: string;
  name: string;
  credits: number;
  grade: string;
  attendance: string;
  professor: string;
  email: string;
  schedule: string;
  room: string;
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  method: string;
  amount: number;
  status: "Paid" | "Pending";
}

interface Activity {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "academic" | "financial" | "attendance" | "system";
}

export default function DashboardClient({ session }: DashboardClientProps) {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"dashboard" | "academic" | "attendance" | "finance" | "profile" | "settings">("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Profile Form States
  const [profileName, setProfileName] = useState(session?.user?.name || "Alex Mercer");
  const [profilePhone, setProfilePhone] = useState("+1 (555) 382-9904");
  const [profileMajor, setProfileMajor] = useState("Computer Science & Engineering");
  const [profileImage, setProfileImage] = useState(session?.user?.image || "");

  // Settings States
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  // Financial States
  const [outstandingBalance, setOutstandingBalance] = useState(1250.0);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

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

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    triggerToast("All notifications marked as read");
  };

  // Mock Academic Records
  const initialCourses: Course[] = [
    {
      code: "CS-302",
      name: "Data Structures & Algorithms",
      credits: 4.0,
      professor: "Dr. Priya Sharma",
      email: "priya.sharma@college.edu",
      grade: "A+",
      attendance: "96.5%",
      schedule: "Mon, Wed 09:00 AM",
      room: "Block C - Room 402"
    },
    {
      code: "CS-340",
      name: "Database Management Systems",
      credits: 3.0,
      professor: "Prof. Rajesh Kumar",
      email: "rajesh.kumar@college.edu",
      grade: "A",
      attendance: "94.2%",
      schedule: "Mon, Wed 11:30 AM",
      room: "Block B - Room 102"
    },
    {
      code: "CS-312",
      name: "Machine Learning Fundamentals",
      credits: 4.0,
      professor: "Dr. Ananya Iyer",
      email: "ananya.iyer@college.edu",
      grade: "A+",
      attendance: "98.1%",
      schedule: "Tue, Thu 02:00 PM",
      room: "Lab A - Computing Centre"
    },
    {
      code: "CS-350",
      name: "Artificial Intelligence",
      credits: 3.0,
      professor: "Dr. Vikram Reddy",
      email: "vikram.reddy@college.edu",
      grade: "A",
      attendance: "95.8%",
      schedule: "Tue, Thu 09:30 AM",
      room: "Block A - Seminar Hall"
    },
    {
      code: "CS-360",
      name: "Computer Networks",
      credits: 3.0,
      professor: "Prof. Suresh Babu",
      email: "suresh.babu@college.edu",
      grade: "B+",
      attendance: "89.4%",
      schedule: "Fri 10:00 AM",
      room: "Physics Lab II"
    },
    {
      code: "CS-370",
      name: "Software Engineering",
      credits: 2.0,
      professor: "Dr. Meena Krishnan",
      email: "meena.krishnan@college.edu",
      grade: "A",
      attendance: "97.0%",
      schedule: "Fri 02:00 PM",
      room: "Block D - Room 204"
    },
  ];

  // Mock Transactions
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "TXN-9843", date: "Jul 10, 2026", description: "Semester 6 Lab Fee", method: "Visa **** 4820", amount: 150.0, status: "Paid" },
    { id: "TXN-9721", date: "Jun 15, 2026", description: "Semester 6 Tuition Deposit", method: "Google Pay", amount: 2500.0, status: "Paid" },
    { id: "TXN-9650", date: "May 10, 2026", description: "Annual Library Fee", method: "MasterCard **** 1290", amount: 75.0, status: "Paid" },
    { id: "TXN-9502", date: "Apr 22, 2026", description: "Lost ID Replacement Card", method: "Cash at Desk", amount: 25.0, status: "Paid" },
  ]);

  // Mock Activities
  const recentActivities: Activity[] = [
    { id: "act-1", title: "Assignment Graded", description: "CS-312: Final Project Phase 1 graded - A+", time: "2 hours ago", type: "academic" },
    { id: "act-2", title: "Attendance Checked", description: "Marked Present in Software Architecture lecture", time: "5 hours ago", type: "attendance" },
    { id: "act-3", title: "Payment Receipt", description: "Payment confirmation for Semester 6 Lab Fee ($150)", time: "1 day ago", type: "financial" },
    { id: "act-4", title: "Course Enrolled", description: "Officially registered for PHY-104 Electromagnetism & Waves", time: "6 days ago", type: "academic" },
  ];

  // Form payment handling
  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvv) {
      triggerToast("Please fill in all credit card fields");
      return;
    }
    setPaymentProcessing(true);

    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        const newTxn: Transaction = {
          id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          description: "Semester 6 Remaining Tuition",
          method: "Visa **** " + cardNumber.slice(-4),
          amount: outstandingBalance,
          status: "Paid",
        };
        setTransactions([newTxn, ...transactions]);
        setOutstandingBalance(0);
        setIsPayModalOpen(false);
        setPaymentSuccess(false);
        setCardNumber("");
        setCardExpiry("");
        setCardCvv("");
        triggerToast("Payment successful! Balance updated.");
      }, 1500);
    }, 2000);
  };

  // Form Profile Update Handler
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast("Profile details updated successfully!");
  };

  return (
    <div className="min-h-screen bg-[#06070a] text-gray-200 font-sans flex flex-col md:flex-row relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-100 flex items-center gap-3 bg-blue-600/90 text-white px-5 py-3.5 rounded-xl border border-blue-400/30 shadow-[0_8px_32px_rgba(59,130,246,0.3)] backdrop-blur-md transition-all duration-300">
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

      {/* SIDEBAR NAVIGATION (Desktop: sticky sidebar, Mobile: overlay drawer) */}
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
            {[
              { id: "dashboard", label: "Dashboard", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg> },
              { id: "academic", label: "Academic Records", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg> },
              { id: "attendance", label: "Attendance", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
              { id: "finance", label: "Financial Portal", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
              { id: "profile", label: "Profile", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
              { id: "settings", label: "Settings", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer
                  ${activeTab === item.id 
                    ? "bg-gradient-to-r from-blue-500/15 to-purple-500/10 border-l-4 border-blue-500 text-white shadow-sm" 
                    : "text-gray-400 hover:text-white hover:bg-white/[0.03]"
                  }
                `}
              >
                <span className={activeTab === item.id ? "text-blue-400" : "text-gray-500"}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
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
              {activeTab === "academic" ? "Academic Records" : activeTab === "finance" ? "Financial Portal" : activeTab}
            </h1>
            <p className="text-xs text-gray-400">Manage, monitor, and configure your student information.</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input (Interactive filter for courses/transactions) */}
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

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2.5 rounded-xl border border-white/[0.06] bg-white/[0.01] text-gray-300 hover:text-white hover:bg-white/[0.04] transition-all relative cursor-pointer"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {notifications.some(n => !n.read) && (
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

        {/* 1. DASHBOARD VIEW */}
        {activeTab === "dashboard" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-blue-500/10 bg-gradient-to-r from-[#0d1430] via-[#090b16] to-[#120e2e] p-8 shadow-2xl">
              <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-blue-500/10 to-transparent pointer-events-none" />
              <div className="relative flex flex-col md:flex-row md:justify-between md:items-center gap-6">
                <div>
                  <span className="px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-[10px] text-blue-400 font-bold tracking-wider uppercase">
                    Spring Term 2026
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black text-white mt-3 tracking-tight">
                    Welcome back, {profileName}!
                  </h1>
                  <p className="text-gray-400 text-sm mt-1 max-w-xl">
                    You are enrolled in <span className="text-blue-400 font-semibold">{profileMajor}</span>. All course schedules are up to date. You have two pending assignments due this week.
                  </p>
                </div>
                <div className="shrink-0 flex gap-3">
                  <button 
                    onClick={() => setActiveTab("academic")}
                    className="px-4 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-xs font-bold text-gray-300 hover:text-white hover:bg-white/[0.06] transition-all cursor-pointer"
                  >
                    View Schedule
                  </button>
                  <button
                    onClick={() => {
                      if (outstandingBalance > 0) {
                        setActiveTab("finance");
                        setIsPayModalOpen(true);
                      } else {
                        triggerToast("Your balance is fully cleared!");
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-xs font-bold text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all cursor-pointer"
                  >
                    {outstandingBalance > 0 ? "Pay Tuition" : "Cleared Balance"}
                  </button>
                </div>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Active Courses", val: "6", subtitle: "2 upcoming finals", color: "text-blue-400", bg: "from-blue-500/10", border: "border-blue-500/20", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg> },
                { title: "Attendance Rate", val: "94.2%", subtitle: "+1.2% this month", color: "text-emerald-400", bg: "from-emerald-500/10", border: "border-emerald-500/20", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
                { title: "Cumulative GPA", val: "3.85", subtitle: "Top 5% of class", color: "text-purple-400", bg: "from-purple-500/10", border: "border-purple-500/20", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v8m0-8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
                { title: "Pending Tasks", val: "4 Tasks", subtitle: "Due before Sunday", color: "text-amber-400", bg: "from-amber-500/10", border: "border-amber-500/20", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg> },
              ].map((c, idx) => (
                <div key={idx} className={`rounded-2xl bg-gradient-to-b ${c.bg} to-transparent border ${c.border} p-5 glass-card cursor-pointer`} onClick={() => idx === 1 ? setActiveTab("attendance") : idx === 0 ? setActiveTab("academic") : undefined}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{c.title}</span>
                    <span className={c.color}>{c.icon}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white">{c.val}</h3>
                  <span className="text-[10px] text-gray-500 mt-1 block">{c.subtitle}</span>
                </div>
              ))}
            </div>

            {/* Dashboard Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Upcoming Classes Section */}
              <div className="lg:col-span-2 rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/[0.04]">
                  <h3 className="font-extrabold text-sm text-white tracking-wide uppercase">Today's Class Schedule</h3>
                  <span className="text-[10px] text-gray-400 font-semibold">Jul 16, 2026</span>
                </div>
                <div className="flex flex-col gap-4">
                  {[
                    { time: "09:00 AM - 10:30 AM", code: "CS-302", title: "Data Structures & Algorithms", room: "Block C - Room 402", status: "Completed", statusColor: "bg-gray-500/20 text-gray-400 border-gray-500/30" },
                    { time: "11:30 AM - 01:00 PM", code: "CS-340", title: "Database Management Systems", room: "Block B - Room 102", status: "Live Now", statusColor: "bg-red-500/20 text-red-400 border-red-500/35 animate-pulse" },
                    { time: "02:00 PM - 03:30 PM", code: "CS-312", title: "Machine Learning Fundamentals", room: "Lab A - Computing Centre", status: "Scheduled", statusColor: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
                  ].map((cls, idx) => (
                    <div key={idx} className="flex gap-4 p-3.5 rounded-xl border border-white/[0.03] bg-white/[0.01] hover:bg-white/[0.03] transition-all">
                      <div className="shrink-0 flex flex-col justify-center items-center px-3 py-1.5 bg-white/[0.02] border border-white/[0.04] rounded-lg">
                        <span className="text-[9px] text-gray-500 font-bold uppercase">Time</span>
                        <span className="text-[11px] text-white font-extrabold mt-0.5 text-center">{cls.time.split(" ")[0]}</span>
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] text-blue-400 font-bold tracking-wider">{cls.code}</span>
                            <h4 className="text-xs font-bold text-white leading-tight mt-0.5">{cls.title}</h4>
                          </div>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full border ${cls.statusColor} font-bold`}>{cls.status}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mt-2">
                          <svg className="h-3 w-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {cls.room}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity Section */}
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/[0.04]">
                  <h3 className="font-extrabold text-sm text-white tracking-wide uppercase">Recent Activity</h3>
                </div>
                <div className="flex flex-col gap-4">
                  {recentActivities.map((act) => (
                    <div key={act.id} className="flex gap-3">
                      <div className={`shrink-0 h-7 w-7 rounded-lg border flex items-center justify-center
                        ${act.type === 'academic' ? 'bg-purple-500/10 border-purple-500/25 text-purple-400' : ''}
                        ${act.type === 'attendance' ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' : ''}
                        ${act.type === 'financial' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400' : ''}
                      `}>
                        {act.type === "academic" ? (
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" /></svg>
                        ) : act.type === "attendance" ? (
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        ) : (
                          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="text-[11px] font-bold text-white truncate">{act.title}</h4>
                          <span className="text-[8px] text-gray-500 shrink-0">{act.time}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 leading-normal mt-0.5">{act.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. ACADEMIC RECORDS VIEW */}
        {activeTab === "academic" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Term overview summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex flex-col gap-2">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Total Credits Earned</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">112</span>
                  <span className="text-xs text-gray-400">/ 128 Credits</span>
                </div>
                <div className="w-full bg-white/[0.05] h-1.5 rounded-full mt-2">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: "87.5%" }} />
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex flex-col gap-2">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Academic Standing</span>
                <span className="text-2xl font-black text-emerald-400">First Class Distinction</span>
                <span className="text-[10px] text-gray-400">Satisfies scholarship requirements</span>
              </div>
              <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex flex-col justify-between gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase">Official Transcript</span>
                    <p className="text-[11px] text-gray-400 mt-1">Request digital copy (PDF format)</p>
                  </div>
                </div>
                <button
                  onClick={() => triggerToast("Generating transcript download link... Check downloads folder shortly.")}
                  className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-xs font-bold text-white rounded-xl transition-all cursor-pointer text-center"
                >
                  Download Transcript
                </button>
              </div>
            </div>

            {/* Courses Table */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] overflow-hidden">
              <div className="px-6 py-4 border-b border-white/[0.06] flex justify-between items-center bg-white/[0.01]">
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wide">Spring 2026 Course List</h3>
                <span className="px-2 py-0.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-[9px] text-blue-400 font-bold">
                  {initialCourses.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase())).length} Courses
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.04] text-[10px] text-gray-400 font-bold uppercase bg-white/[0.01]">
                      <th className="px-6 py-3.5">Code</th>
                      <th className="px-6 py-3.5">Course Name</th>
                      <th className="px-6 py-3.5">Credits</th>
                      <th className="px-6 py-3.5">Professor</th>
                      <th className="px-6 py-3.5 text-center">Grade</th>
                      <th className="px-6 py-3.5 text-center">Attendance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.03] text-xs">
                    {initialCourses
                      .filter((c) => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((course) => (
                        <tr key={course.code} className="hover:bg-white/[0.02] transition-all">
                          <td className="px-6 py-4 font-bold text-blue-400">{course.code}</td>
                          <td className="px-6 py-4 text-white font-medium">{course.name}</td>
                          <td className="px-6 py-4 text-gray-300">{course.credits.toFixed(1)}</td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col">
                              <span className="text-gray-300 font-medium">{course.professor}</span>
                              <a href={`mailto:${course.email}`} className="text-[10px] text-blue-500/70 hover:underline">{course.email}</a>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold
                              ${course.grade.startsWith('A') ? 'bg-emerald-500/15 border-emerald-500/25 text-emerald-400' : 'bg-amber-500/15 border-amber-500/25 text-amber-400'}
                            `}>
                              {course.grade}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center font-bold text-white">
                            <div className="flex items-center justify-center gap-1.5">
                              <span className={parseFloat(course.attendance) >= 90 ? "text-emerald-400" : "text-amber-400"}>
                                {course.attendance}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. ATTENDANCE VIEW */}
        {activeTab === "attendance" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Present Lectures</span>
                <span className="text-3xl font-black text-emerald-400">132</span>
                <span className="text-[10px] text-gray-400 mt-1">Successfully attended lectures this term</span>
              </div>
              <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Absent Lectures</span>
                <span className="text-3xl font-black text-red-400">6</span>
                <span className="text-[10px] text-gray-400 mt-1">Maximum allowed per term is 15 days</span>
              </div>
              <div className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.01] flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Excused Absences</span>
                <span className="text-3xl font-black text-amber-400">2</span>
                <span className="text-[10px] text-gray-400 mt-1">Backed by medical certificates</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Month calendar visualization */}
              <div className="lg:col-span-2 rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/[0.04]">
                  <h3 className="font-extrabold text-sm text-white uppercase tracking-wide">Attendance Heatmap (July 2026)</h3>
                  <span className="text-xs text-gray-400">Monthly breakdown</span>
                </div>
                
                {/* 31 days representation grid */}
                <div className="grid grid-cols-7 gap-2.5 max-w-sm mx-auto my-4 text-center">
                  {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(d => (
                    <span key={d} className="text-[10px] font-bold text-gray-500 uppercase">{d}</span>
                  ))}
                  {/* Empty offsets for calendar */}
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div key={`offset-${i}`} />
                  ))}
                  {/* Generate 30 days */}
                  {Array.from({ length: 30 }).map((_, i) => {
                    const day = i + 1;
                    const isExcused = day === 12 || day === 13;
                    const isAbsent = day === 6 || day === 21;
                    const isSunday = (day + 2) % 7 === 0;
                    const isSaturday = (day + 3) % 7 === 0;

                    let bgClass = "bg-emerald-500/20 border-emerald-500/40 text-emerald-400";
                    if (isSunday || isSaturday) bgClass = "bg-white/[0.02] border-white/[0.04] text-gray-600";
                    else if (isAbsent) bgClass = "bg-red-500/20 border-red-500/40 text-red-400";
                    else if (isExcused) bgClass = "bg-amber-500/20 border-amber-500/40 text-amber-400";

                    return (
                      <div
                        key={day}
                        title={`July ${day}: ${isAbsent ? "Absent" : isExcused ? "Excused" : isSunday || isSaturday ? "Weekend" : "Present"}`}
                        className={`h-9 w-9 rounded-lg border text-xs font-bold flex items-center justify-center transition-all hover:scale-110 cursor-pointer ${bgClass}`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
                
                <div className="flex gap-4 items-center justify-center text-[10px] border-t border-white/[0.03] pt-4 mt-2">
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded bg-emerald-500" /> Present</div>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded bg-red-500" /> Absent</div>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded bg-amber-500" /> Excused</div>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded bg-gray-700" /> Weekend</div>
                </div>
              </div>

              {/* Course attendance lists */}
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 flex flex-col gap-4">
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wide pb-3 border-b border-white/[0.04]">Course Rates</h3>
                <div className="flex flex-col gap-4.5">
                  {initialCourses.map((c) => (
                    <div key={c.code} className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs font-bold text-white">{c.name}</span>
                        <span className={`text-xs font-black ${parseFloat(c.attendance) >= 90 ? "text-emerald-400" : "text-amber-400"}`}>
                          {c.attendance}
                        </span>
                      </div>
                      <div className="w-full bg-white/[0.04] h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${parseFloat(c.attendance) >= 90 ? "bg-emerald-500" : "bg-amber-500"}`}
                          style={{ width: c.attendance }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. FINANCIAL PORTAL VIEW */}
        {activeTab === "finance" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* Account Balance Card */}
            <div className="relative overflow-hidden rounded-3xl border border-blue-500/10 bg-gradient-to-r from-[#0d1430] to-[#090b16] p-8 shadow-2xl">
              <div className="absolute top-0 right-0 w-[45%] h-full bg-gradient-to-l from-blue-500/10 to-transparent pointer-events-none" />
              <div className="relative flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
                <div>
                  <span className="px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/5 text-[10px] text-blue-400 font-bold tracking-wider uppercase">
                    Account Status
                  </span>
                  <h3 className="text-xs text-gray-400 font-bold uppercase mt-4">Outstanding Tuition Balance</h3>
                  <h1 className="text-4xl font-black text-white mt-1">
                    ${outstandingBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </h1>
                  <p className="text-[10px] text-gray-500 mt-2">Due by: August 1, 2026</p>
                </div>
                {outstandingBalance > 0 ? (
                  <button
                    onClick={() => setIsPayModalOpen(true)}
                    className="px-6 py-3.5 rounded-2xl bg-blue-500 hover:bg-blue-600 text-xs font-black text-white tracking-wider uppercase shadow-xl shadow-blue-500/20 hover:shadow-blue-500/35 transition-all cursor-pointer"
                  >
                    Pay Balance Now
                  </button>
                ) : (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 font-bold text-xs">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Full Balance Paid
                  </div>
                )}
              </div>
            </div>

            {/* Transaction History */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] overflow-hidden">
              <div className="px-6 py-4 border-b border-white/[0.06] flex justify-between items-center bg-white/[0.01]">
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wide">Transaction History</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.04] text-[10px] text-gray-400 font-bold uppercase bg-white/[0.01]">
                      <th className="px-6 py-3.5">ID</th>
                      <th className="px-6 py-3.5">Date</th>
                      <th className="px-6 py-3.5">Description</th>
                      <th className="px-6 py-3.5">Method</th>
                      <th className="px-6 py-3.5 text-right">Amount</th>
                      <th className="px-6 py-3.5 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.03] text-xs">
                    {transactions
                      .filter((t) => t.description.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((t) => (
                        <tr key={t.id} className="hover:bg-white/[0.02] transition-all">
                          <td className="px-6 py-4 font-bold text-gray-400">{t.id}</td>
                          <td className="px-6 py-4 text-gray-400">{t.date}</td>
                          <td className="px-6 py-4 text-white font-medium">{t.description}</td>
                          <td className="px-6 py-4 text-gray-400">{t.method}</td>
                          <td className="px-6 py-4 text-right font-bold text-white">${t.amount.toFixed(2)}</td>
                          <td className="px-6 py-4 text-center">
                            <span className="px-2 py-0.5 rounded-full border text-[9px] font-bold bg-emerald-500/15 border-emerald-500/25 text-emerald-400">
                              {t.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 5. PROFILE VIEW */}
        {activeTab === "profile" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card & Info */}
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 flex flex-col items-center text-center gap-4">
                <div className="relative group">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile Avatar"
                      className="h-28 w-28 rounded-full border-2 border-blue-500/40 object-cover"
                    />
                  ) : (
                    <div className="h-28 w-28 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500/40 flex items-center justify-center font-black text-blue-400 text-3xl">
                      {profileName[0]}
                    </div>
                  )}
                  <button 
                    type="button"
                    onClick={() => {
                      const newUrl = prompt("Enter new avatar image URL:");
                      if (newUrl) {
                        setProfileImage(newUrl);
                        triggerToast("Avatar updated successfully!");
                      }
                    }}
                    className="absolute inset-0 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[10px] text-white font-bold cursor-pointer"
                  >
                    Change Photo
                  </button>
                </div>

                <div className="mt-2">
                  <h2 className="text-lg font-extrabold text-white leading-tight">{profileName}</h2>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold block w-max mx-auto mt-2">
                    Undergraduate Student
                  </span>
                </div>

                <div className="w-full flex flex-col gap-2 pt-4 border-t border-white/[0.04] text-xs text-left">
                  <div className="flex justify-between py-1.5"><span className="text-gray-400">Student ID:</span><span className="font-semibold text-white">STU-2026-8843</span></div>
                  <div className="flex justify-between py-1.5"><span className="text-gray-400">Academic Term:</span><span className="font-semibold text-white">Semester 6</span></div>
                  <div className="flex justify-between py-1.5"><span className="text-gray-400">Admission Year:</span><span className="font-semibold text-white">2023</span></div>
                  <div className="flex justify-between py-1.5"><span className="text-gray-400">University Email:</span><span className="font-semibold text-blue-400 truncate max-w-[150px]">{session?.user?.email || "student@apex.edu"}</span></div>
                </div>
              </div>

              {/* Edit Details Form */}
              <div className="lg:col-span-2 rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6">
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wide pb-3 border-b border-white/[0.04] mb-6">Student Information</h3>
                <form onSubmit={handleProfileUpdate} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Full Name</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="px-3.5 py-2.5 text-xs rounded-xl glass-input"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Academic Major</label>
                      <input
                        type="text"
                        value={profileMajor}
                        onChange={(e) => setProfileMajor(e.target.value)}
                        className="px-3.5 py-2.5 text-xs rounded-xl glass-input"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Phone Number</label>
                      <input
                        type="text"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="px-3.5 py-2.5 text-xs rounded-xl glass-input"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] text-gray-400 font-bold uppercase">Advisor</label>
                      <input
                        type="text"
                        value="Dr. Elizabeth Vance"
                        disabled
                        className="px-3.5 py-2.5 text-xs rounded-xl border border-white/[0.03] bg-white/[0.01] text-gray-500 cursor-not-allowed"
                      />
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.04]">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* 6. SETTINGS VIEW */}
        {activeTab === "settings" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 max-w-2xl">
              <h3 className="font-extrabold text-sm text-white uppercase tracking-wide pb-3 border-b border-white/[0.04] mb-6">Portal Configuration</h3>
              <div className="flex flex-col gap-6">
                
                {/* Notification preferences */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Alert Preferences</h4>
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center py-1">
                      <div>
                        <h5 className="text-xs font-bold text-white">Email Notifications</h5>
                        <p className="text-[10px] text-gray-400 mt-0.5">Receive academic, attendance, and fee alerts via email.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={emailNotifs}
                        onChange={(e) => {
                          setEmailNotifs(e.target.checked);
                          triggerToast(`Email alerts ${e.target.checked ? "enabled" : "disabled"}`);
                        }}
                        className="h-4 w-4 text-blue-500 rounded border-white/[0.08] bg-white/[0.02]"
                      />
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <div>
                        <h5 className="text-xs font-bold text-white">SMS Alerts</h5>
                        <p className="text-[10px] text-gray-400 mt-0.5">Receive crucial timetable changes directly on your phone.</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={smsNotifs}
                        onChange={(e) => {
                          setSmsNotifs(e.target.checked);
                          triggerToast(`SMS alerts ${e.target.checked ? "enabled" : "disabled"}`);
                        }}
                        className="h-4 w-4 text-blue-500 rounded border-white/[0.08] bg-white/[0.02]"
                      />
                    </div>
                  </div>
                </div>

                {/* Security */}
                <div className="flex flex-col gap-4 border-t border-white/[0.04] pt-6">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Portal Security</h4>
                  <div className="flex justify-between items-center py-1">
                    <div>
                      <h5 className="text-xs font-bold text-white">Two-Factor Authentication (2FA)</h5>
                      <p className="text-[10px] text-gray-400 mt-0.5">Enforce verification code upon credentials login.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={twoFactor}
                      onChange={(e) => {
                        setTwoFactor(e.target.checked);
                        triggerToast(`2FA security ${e.target.checked ? "enabled" : "disabled"}`);
                      }}
                      className="h-4 w-4 text-blue-500 rounded border-white/[0.08] bg-white/[0.02]"
                    />
                  </div>
                </div>

                {/* Active Session details */}
                <div className="flex flex-col gap-4 border-t border-white/[0.04] pt-6">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Active Device Sessions</h4>
                  <div className="p-3.5 rounded-xl border border-white/[0.04] bg-white/[0.01] flex justify-between items-center text-xs">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-gray-400">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      </div>
                      <div>
                        <h5 className="font-bold text-white">Windows PC (Chrome Browser)</h5>
                        <p className="text-[10px] text-emerald-400 mt-0.5">Active Session • Current Device</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-500">Location: Delhi, India</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </main>

      {/* 7. FINANCIAL PAYMENT MODAL */}
      {isPayModalOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0e1a]/95 backdrop-blur-2xl p-8 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.8)]">
            <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-blue-500/5 blur-[80px]" />

            <div className="relative flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-[9px] text-blue-400 font-bold uppercase tracking-wider">
                    SaaS Gateway
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-2">Secure Tuition Payment</h3>
                </div>
                <button
                  onClick={() => setIsPayModalOpen(false)}
                  className="p-1.5 rounded-lg border border-white/[0.06] text-gray-400 hover:text-white hover:bg-white/[0.04] transition-all cursor-pointer"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {paymentSuccess ? (
                <div className="flex flex-col items-center justify-center py-8 gap-4 animate-scale-up">
                  <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
                    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.0} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-center">
                    <h4 className="font-extrabold text-white">Payment Received!</h4>
                    <p className="text-xs text-gray-400 mt-1">Your ledger has been successfully updated.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePayment} className="flex flex-col gap-4">
                  <div className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.01] flex justify-between items-center">
                    <span className="text-xs text-gray-400 font-bold">Outstanding Balance:</span>
                    <span className="text-lg font-black text-white">${outstandingBalance.toFixed(2)}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Cardholder Name</label>
                    <input
                      type="text"
                      defaultValue={profileName}
                      className="px-3.5 py-2.5 text-xs rounded-xl glass-input"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl glass-input pl-10"
                        required
                      />
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.slice(0, 5))}
                        className="px-3.5 py-2.5 text-xs rounded-xl glass-input"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">CVV</label>
                      <input
                        type="password"
                        placeholder="***"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                        className="px-3.5 py-2.5 text-xs rounded-xl glass-input"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={paymentProcessing}
                    className="w-full mt-4 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-xs font-bold text-white shadow-lg shadow-blue-500/20 disabled:bg-blue-500/50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {paymentProcessing ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Verifying Funds...
                      </>
                    ) : (
                      `Pay $${outstandingBalance.toFixed(2)}`
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
