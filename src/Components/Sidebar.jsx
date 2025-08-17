// src/Components/Sidebar.jsx
import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  FaUserTie,
  FaUserCheck,
  FaComments,
  FaFileAlt,
  FaCog,
  FaPhone,
} from "react-icons/fa";
import "./Sidebar.css";

/**
 * Props:
 * - isOpen: boolean
 * - onNav?: (key: 'lawyers' | 'assigned' | 'chat' | 'calls' | 'consultations' | 'documents' | 'settings') => void
 * - activeKey?: same union -> used for highlighting when onNav is provided
 *
 * Behavior:
 * - If onNav is provided (Dashboard master mode), ALL items call onNav (no routing).
 * - If onNav is NOT provided, items fall back to <Link> using sensible paths.
 */
export default function Sidebar({ isOpen, onNav, activeKey }) {
  const location = useLocation();

  const items = [
    { id: "lawyers", label: "Find Lawyers", icon: FaUserTie, href: "/dashboard" },
    { id: "assigned", label: "Assigned Lawyer", icon: FaUserCheck, href: "/dashboard?view=assigned" },
    { id: "chat", label: "Messages", icon: FaComments, href: "/dashboard?view=chat" },
    { id: "calls", label: "Calls", icon: FaPhone, href: "/dashboard?view=calls" },
    { id: "consultations", label: "Consultations", icon: FaComments, href: "/dashboard?view=consultations" },
    { id: "documents", label: "Documents", icon: FaFileAlt, href: "/dashboard?view=documents" },
    { id: "settings", label: "Settings", icon: FaCog, href: "/dashboard?view=settings" },
  ];

  const isActive = (id, href) => {
    // In Dashboard master mode, highlight using activeKey
    if (onNav) return activeKey === id;
    // Fallback (routing mode): highlight via path query
    return location.pathname + location.search === href
      || location.pathname.startsWith(href.replace(/\?.*$/, ""));
  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Logo */}
      <h2 className="sidebar-logo">
        <span className="logo-full">Advocate AI</span>
        <span className="logo-short">AI</span>
      </h2>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {items.map(({ id, label, icon: Icon, href }) => {
          const active = isActive(id, href);

          // Dashboard master mode → use onNav for everything
          if (onNav) {
            return (
              <button
                key={id}
                type="button"
                className={`nav-link ${active ? "active" : ""}`}
                aria-label={label}
                onClick={() => onNav(id)}
              >
                <div className="icon-box"><Icon /></div>
                <span>{label}</span>
              </button>
            );
          }

          // Fallback routing mode (not used in your current setup)
          return (
            <Link
              key={id}
              to={href}
              className={`nav-link ${active ? "active" : ""}`}
              aria-label={label}
            >
              <div className="icon-box"><Icon /></div>
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
