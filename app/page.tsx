"use client";

import { useState } from "react";
import { Menu, Zap } from "lucide-react";
import Sidebar from "@/components/ui/Sidebar";

export default function DashboardPage() {
  const [isMobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="dashboard-bg min-h-screen flex overflow-hidden font-sans bg-slate-50">
      {/* Decorative Blobs */}
      <div className="fixed -top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-40 bg-indigo-100" />
      <div className="fixed -bottom-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-30 bg-purple-100" />

      {/* --- MOBILE TOGGLE BUTTON --- */}
      <header className="fixed top-0 left-0 right-0 h-16 flex items-center px-6 z-40 lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl bg-white shadow-md border border-slate-200 text-indigo-600 hover:bg-slate-50 transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="ml-4 flex items-center gap-2">
           <Zap className="h-5 w-5 text-indigo-600 fill-current" />
           <span className="font-bold text-slate-800">Simplera</span>
        </div>
      </header>

      {/* Sidebar Component */}
      <Sidebar isMobileOpen={isMobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto pt-20 lg:pt-0">
        <div className="p-6 lg:p-10">
          <h1 className="text-2xl font-bold text-slate-800">Welcome to Dashboard</h1>
          <p className="text-slate-500">Your inventory overview starts here.</p>
          
          {/* Dashboard Cards Content Goes Here */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="h-32 bg-white/60 backdrop-blur-md border border-white rounded-3xl shadow-sm" />
             <div className="h-32 bg-white/60 backdrop-blur-md border border-white rounded-3xl shadow-sm" />
             <div className="h-32 bg-white/60 backdrop-blur-md border border-white rounded-3xl shadow-sm" />
          </div>
        </div>
      </main>
    </div>
  );
}