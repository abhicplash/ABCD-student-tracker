"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  Layers,
  CalendarCheck,
  ClipboardList,
  ChartNoAxesCombined,
  Wallet,
  BriefcaseBusiness,
  Settings,
} from "lucide-react";

import "./Sidebar.css";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Students",
    path: "/students",
    icon: Users,
  },
  {
    name: "Batches",
    path: "/batches",
    icon: Layers,
  },
  {
    name: "Attendance",
    path: "/attendance",
    icon: CalendarCheck,
  },
  {
    name: "Tasks",
    path: "/tasks",
    icon: ClipboardList,
  },
  {
    name: "Performance",
    path: "/performance",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Fees",
    path: "/fees",
    icon: Wallet,
  },
  {
    name: "Placement",
    path: "/placement",
    icon: BriefcaseBusiness,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === "/") {
      return pathname === "/";
    }

    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <aside className="sidebar">
      {/* Logo Section */}

      <div className="sidebar-logo">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="LearnLikeABCD"
            width={260}
            height={75}
            priority
          />
        </Link>

        <p>Student Tracker</p>
      </div>

      {/* Navigation Section */}

      <nav className="sidebar-nav" aria-label="Main navigation">
        <p className="sidebar-label">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`sidebar-link ${isActive(item.path) ? "active" : ""}`}
              aria-current={isActive(item.path) ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={1.8} />

              <span>{item.name}</span>
            </Link>
          );
        })}

        {/* Preferences */}

        <p className="sidebar-label preferences-label">PREFERENCES</p>

        <Link
          href="/settings"
          className={`sidebar-link ${isActive("/settings") ? "active" : ""}`}
          aria-current={isActive("/settings") ? "page" : undefined}
        >
          <Settings size={20} strokeWidth={1.8} />

          <span>Settings</span>
        </Link>
      </nav>

      {/* Footer Section */}

      <div className="sidebar-footer">
        <h4>LearnLikeABCD</h4>
        <p>Student Tracker v1.0</p>
      </div>
    </aside>
  );
}
