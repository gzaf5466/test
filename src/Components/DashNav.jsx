// src/Components/DashNav.jsx
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import useIsMobile from "../hooks/useIsMobile";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  PhoneCall,
  User,
} from "lucide-react";

export default function DashNav() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path) => navigate(path);
  const isActive = (path) => location.pathname.startsWith(path);

  // shared classes
  const disabled =
    "opacity-50 pointer-events-none cursor-not-allowed select-none";
  const activeColor = "text-purple-400";
  const inactiveColor = "text-gray-300";
  const inactiveColorDesktop = "text-gray-200";
  const hover = "transition hover:text-purple-400";

  if (isMobile) {
    // 📱 Bottom nav (mobile only)
    return (
      <div className="fixed bottom-0 left-0 w-full bg-gray-900 text-white flex justify-around py-2 shadow-lg z-50 border-t border-gray-700">
        {/* Dashboard */}
        <Link
          to="/dashboard"
          className={`flex flex-col items-center text-xs ${
            isActive("/dashboard") ? activeColor : inactiveColor
          }`}
        >
          <LayoutDashboard size={22} />
          <span>Dashboard</span>
        </Link>

        {/* Lawyers -> Dashboard */}
        <Link
          to="/dashboard"
          className={`flex flex-col items-center text-xs ${
            isActive("/dashboard") ? activeColor : inactiveColor
          }`}
        >
          <Users size={22} />
          <span>Lawyers</span>
        </Link>

        {/* Messages (disabled) */}
        <div className={`flex flex-col items-center text-xs ${disabled}`}>
          <MessageSquare size={22} />
          <span>Messages</span>
        </div>

        {/* Calls (disabled) */}
        <div className={`flex flex-col items-center text-xs ${disabled}`}>
          <PhoneCall size={22} />
          <span>Calls</span>
        </div>

        {/* Profile -> Dashboard */}
        <Link
          to="/dashboard"
          className={`flex flex-col items-center text-xs ${
            isActive("/dashboard") ? activeColor : inactiveColor
          }`}
        >
          <User size={22} />
          <span>Profile</span>
        </Link>
      </div>
    );
  }

  // 💻 Top nav (desktop only)
  return (
    <nav className="fixed top-0 left-0 right-0 px-8 py-4 bg-gray-900 text-white flex justify-between items-center shadow-lg z-50">
      <button
        className="text-2xl font-bold"
        onClick={() => handleNav("/dashboard")}
      >
        Advocate AI
      </button>

      <div className="flex space-x-8 text-base font-medium items-center">
        {/* Dashboard */}
        <button
          onClick={() => handleNav("/dashboard")}
          className={`flex items-center gap-2 ${hover} ${
            isActive("/dashboard") ? activeColor : inactiveColorDesktop
          }`}
        >
          <LayoutDashboard size={20} /> Dashboard
        </button>

        {/* Lawyers -> Dashboard */}
        <button
          onClick={() => handleNav("/dashboard")}
          className={`flex items-center gap-2 ${hover} ${
            isActive("/dashboard") ? activeColor : inactiveColorDesktop
          }`}
        >
          <Users size={20} /> Lawyers
        </button>

        {/* Messages (disabled) */}
        <div className={`flex items-center gap-2 ${disabled}`}>
          <MessageSquare size={20} />
          <span>Messages</span>
        </div>

        {/* Calls (disabled) */}
        <div className={`flex items-center gap-2 ${disabled}`}>
          <PhoneCall size={20} />
          <span>Calls</span>
        </div>

        {/* Profile -> Dashboard */}
        <button
          onClick={() => handleNav("/dashboard")}
          className={`flex items-center gap-2 ${hover} ${
            isActive("/dashboard") ? activeColor : inactiveColorDesktop
          }`}
        >
          <User size={20} /> Profile
        </button>
      </div>
    </nav>
  );
}
