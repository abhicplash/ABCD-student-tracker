"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
} from "lucide-react";

import "./Navbar.css";

const pageTitles = {
  "/": "Dashboard",
  "/students": "Students",
  "/batches": "Batches",
  "/attendance": "Attendance",
  "/tasks": "Tasks",
  "/performance": "Performance",
  "/fees": "Fees",
  "/placement": "Placement",
  "/settings": "Settings",
};

export default function Navbar() {
  const pathname = usePathname();

  const [showDropdown, setShowDropdown] =
    useState(false);

  const [search, setSearch] = useState("");

  const [showNotifications, setShowNotifications] =
    useState(false);

  const basePath = "/" + pathname.split("/")[1];

  const pageTitle = pageTitles[basePath] || "Student Tracker";

  return (
    <header className="navbar">

      {/* Page Title */}

      <div className="navbar-left">
        <h3>{pageTitle}</h3>
      </div>

      {/* Right Section */}

      <div className="navbar-right">

        {/* Search */}

        <div className="navbar-search">
          <Search size={18} strokeWidth={1.8} />

          <input
            type="search"
            placeholder="Search anything..."
            aria-label="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Notifications */}

        <div className="notification-wrapper">
          <button
            type="button"
            className="notification-button"
            aria-label="Notifications"
            aria-expanded={showNotifications}
            onClick={() => {
              setShowNotifications((prev) => !prev);
              setShowDropdown(false);
            }}
          >
            <Bell size={21} strokeWidth={1.8} />
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <h4>Notifications</h4>
              <p>No new notifications</p>
            </div>
          )}
        </div>

        <div className="navbar-divider" />

        {/* Admin Profile */}

        <div className="profile-wrapper">
          <button
            type="button"
            className="profile-button"
            aria-expanded={showDropdown}
            aria-label="Admin menu"
            onClick={() => {
              setShowDropdown((prev) => !prev);
              setShowNotifications(false);
            }}
          >
            <div className="profile-avatar">A</div>

            <div className="profile-info">
              <h4>Admin</h4>
              <p>Administrator</p>
            </div>

            <ChevronDown size={16} />
          </button>

          {/* Profile Dropdown */}

          {showDropdown && (
            <div className="profile-dropdown">

              <div className="dropdown-heading">
                <User size={18} />
                <span>Admin Account</span>
              </div>

              <Link
                href="/settings"
                className="dropdown-item"
                onClick={() => setShowDropdown(false)}
              >
                <Settings size={17} />
                Settings
              </Link>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}