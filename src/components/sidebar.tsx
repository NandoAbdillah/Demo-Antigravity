"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Briefcase,
  FileText,
  BarChart2,
  Award,
  Users,
  User,
  Settings,
  HelpCircle,
} from "lucide-react";

interface SidebarProps {
  activeTab?: string;
}

export default function Sidebar({ activeTab }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Home", icon: Home, href: "/" },
    { name: "Jobs", icon: Briefcase, href: "/jobs" },
    { name: "My CV", icon: FileText, href: "/cv" },
    { name: "Job Tracker", icon: BarChart2, href: "#" },
    { name: "Certifications", icon: Award, href: "#" },
    { name: "Community", icon: Users, href: "#" },
    { name: "Profile", icon: User, href: "#" },
  ];

  const bottomItems = [
    { name: "Settings", icon: Settings, href: "#" },
    { name: "Help", icon: HelpCircle, href: "#" },
  ];

  return (
    <aside className="hidden md:flex flex-col bg-surface w-[260px] h-screen sticky left-0 top-0 border-r border-border p-6 gap-4 z-50 shrink-0">
      {/* Brand Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
          <Briefcase className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-xl text-primary leading-tight tracking-tight">CareerFlow</h1>
          <p className="text-xs text-text-muted font-medium">Professional Suite</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          // Check if item is active
          const isActive =
            item.name === "Home"
              ? pathname === "/" || pathname === "/dashboard"
              : item.name === "My CV"
              ? pathname.startsWith("/cv")
              : item.name === "Jobs"
              ? pathname.startsWith("/jobs")
              : false;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center gap-3 px-4 py-3 rounded-lg relative overflow-hidden transition-all duration-200 ${
                isActive
                  ? "bg-secondary text-white font-medium shadow-sm active:scale-95"
                  : "text-text-body hover:bg-surface-container hover:text-primary transition-colors duration-200 active:scale-95 font-medium"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="refined-active-nav-indicator"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? "text-white" : "text-text-body"
                }`}
              />
              <span className="text-[15px]">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Profile */}
      <div className="mt-auto">
        <button className="w-full mb-6 py-3 bg-primary text-white rounded-lg font-semibold text-[15px] hover:bg-primary/90 transition-colors shadow-sm">
          Upgrade to Pro
        </button>

        <div className="flex flex-col gap-2 border-t border-border pt-6">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-4 py-2 text-text-muted hover:bg-surface-container hover:text-primary transition-colors duration-200 rounded-lg font-medium"
              >
                <Icon className="w-5 h-5 text-text-muted" />
                <span className="text-[14px]">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 px-4 flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-border shadow-sm group-hover:ring-2 group-hover:ring-secondary transition-all">
            <img
              alt="User Profile Avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN8LZVkr5JTaXlxofRwnjS9AM5cvcR5pkk2EyLDjypPfyegS59Aw5zeVAY0pm5l-uwQFDoK4Drx8PR14ECi4Hbryur0EaOoC9Y04W9ie80tbcBnr6RH5Uu98t9bLqtSV21SKzNcL83yR9535fiOAS-QHEdoti8Eu4KlUM76QUZDU4VhCjAMrgBEpmc7n1vxbi6uUrxpNKtx_VFaUqVQ1DniT42gx2ehqF34jxNAb8G8zahKNXSesnWqQ"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] font-semibold text-primary transition-colors group-hover:text-secondary">
              Budi Santoso
            </span>
            <span className="text-xs text-text-muted font-medium">Pro Member</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
