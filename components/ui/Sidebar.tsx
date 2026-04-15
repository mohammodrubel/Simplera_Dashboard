"use client";

import React from "react";
import {
  LayoutDashboard, Package, QrCode, FolderTree, Users, 
  ArrowLeftRight, Wrench, Trash2, ClipboardCheck, Bell, 
  ShieldCheck, FileText, Settings, Zap, X 
} from "lucide-react";
import NavSection from "../Navigation";

interface SidebarProps {
  isMobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({ isMobileOpen, setMobileOpen }: SidebarProps) {
  const menuData = [
    {
      title: "1. Main Dashboard",
      items: [{ href: "/dashboard", icon: LayoutDashboard, label: "Overview" }],
    },
    {
      title: "2. Inventory Management",
      items: [
        { href: "/dashboard/assets", icon: Package, label: "All Assets" },
        { href: "/dashboard/register", icon: FileText, label: "Registration" },
        { href: "/dashboard/qr", icon: QrCode, label: "QR Center" },
        { href: "/dashboard/categories", icon: FolderTree, label: "Categories" },
      ],
    },
    {
      title: "3. Operations",
      items: [
        { href: "/dashboard/assign", icon: Users, label: "Assignment" },
        { href: "/dashboard/transfers", icon: ArrowLeftRight, label: "Transfers" },
        { href: "/dashboard/repair", icon: Wrench, label: "Maintenance" },
        { href: "/dashboard/writeoff", icon: Trash2, label: "Disposal" },
      ],
    },
    {
      title: "4. Audit & Verification",
      items: [
        { href: "/dashboard/audit", icon: ClipboardCheck, label: "Annual Check" },
        { href: "/dashboard/trail", icon: ShieldCheck, label: "Audit Trail" },
        { href: "/dashboard/alerts", icon: Bell, label: "Smart Alerts" },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-[60] bg-slate-900/20 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-[70] w-72 transform transition-transform duration-500 ease-in-out lg:static lg:translate-x-0 ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="bg-white/80 backdrop-blur-xl h-[calc(100vh-2rem)] flex flex-col m-4 rounded-3xl border border-white shadow-2xl overflow-hidden">
          {/* Logo Section */}
          <div className="p-6 flex items-center justify-between border-b border-white/20">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                <Zap className="text-white h-6 w-6 fill-current" />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">Simplera</span>
            </div>
            
            {/* Mobile Close Button */}
            <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1 text-slate-400">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Scroll Area */}
          <div className="flex-grow overflow-y-auto px-4 py-6">
            {menuData.map((section, idx) => (
              <NavSection
                key={idx} 
                title={section.title} 
                items={section.items} 
                setMobileOpen={setMobileOpen}
              />
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 bg-white/30 border-t border-white/20">
            <div className="bg-white/50 border border-white p-3 rounded-2xl flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white shadow-sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate">Junior Developer</p>
                <p className="text-[10px] text-slate-500 truncate font-medium uppercase tracking-wider">Admin Access</p>
              </div>
              <Settings className="h-4 w-4 text-slate-400 hover:rotate-90 transition-transform cursor-pointer" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}