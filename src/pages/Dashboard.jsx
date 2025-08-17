// src/pages/Dashboard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar, FaBars } from "react-icons/fa";

import { lawyers } from "../data/lawyers";
import ParticleBackProfile from "../Components/Particlebackprofile";
import Sidebar from "../Components/Sidebar";
import FilterBar from "../Components/FilterBar";
import useIsMobile from "../hooks/useIsMobile";
import AssignedLawyer from "../Components/AssignedLawyer";
import "./Dashboard.css";

/* =========================
   Tiny localStorage helpers
   ========================= */
const ASSIGNED_LAWYER_KEY = "assignedLawyer";
const setAssignedLawyer = (lawyer) => {
  try {
    localStorage.setItem(ASSIGNED_LAWYER_KEY, JSON.stringify(lawyer));
  } catch {}
};
const getAssignedLawyer = () => {
  try {
    const raw = localStorage.getItem(ASSIGNED_LAWYER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

function Dashboard() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const [filteredLawyers, setFilteredLawyers] = useState(lawyers);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState(
    getAssignedLawyer() ? "assigned" : "list"
  ); // 'list' | 'assigned'

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  /* =========================
     Sidebar navigation handler
     ========================= */
  const handleSidebarNav = (key) => {
    if (["assigned", "lawyers", "chat", "calls"].includes(key)) {
      setActiveView(key === "lawyers" ? "list" : key);
    }
    if (isMobile) setSidebarOpen(false);
  };

  /* =========================
     Assign lawyer on Select
     ========================= */
  const handleSelect = (lawyer) => {
    const payload = {
      id: lawyer.id,
      name: lawyer.name,
      avatar: lawyer.image,
      practiceArea: lawyer.type || "Law",
      experience: lawyer.experience,
      city: lawyer.location || lawyer.city || "—",
      fee: lawyer.price || lawyer.fee || "—",
      email: lawyer.email || "",
      rating: lawyer.rating || 0,
      specialization: lawyer.specialization || "",
      bio: lawyer.bio || "",
    };

    setAssignedLawyer(payload);
    alert(`${lawyer.name} is now assigned to you.`);
    setActiveView("assigned");
    if (isMobile) setSidebarOpen(false);
  };

  /* =========================
     Filters
     ========================= */
  const handleFilterChange = (filters) => {
    let updated = [...lawyers];

    if (filters.type) {
      updated = updated.filter((l) => l.type === filters.type);
    }

    if (filters.rating) {
      updated = updated.filter((l) => l.rating === parseInt(filters.rating));
    }

    if (filters.location) {
      updated = updated.filter((l) =>
        (l.location || "").toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.experience) {
      const [min, max] = (filters.experience || "").split("-").map(Number);
      updated = updated.filter((l) => {
        if (Number.isFinite(max)) return l.experience >= min && l.experience <= max;
        return l.experience >= (min || 0);
      });
    }

    if (filters.gender) {
      updated = updated.filter((l) => l.gender === filters.gender);
    }

    if (filters.price) {
      updated = updated.sort((a, b) =>
        filters.price === "low"
          ? (a.price ?? 0) - (b.price ?? 0)
          : (b.price ?? 0) - (a.price ?? 0)
      );
    }

    setFilteredLawyers(updated);
  };

  return (
<div
  className={`flex-1 p-4 md:p-8 ${!isMobile ? "ml-10" : ""} relative z-10`}
>

      {/* Background */}
      <ParticleBackProfile />

      {/* Hamburger (mobile) */}
      {isMobile && (
        <button
          onClick={toggleSidebar}
          className="absolute top-4 left-4 z-50 bg-gray-800 p-2 rounded-md text-white md:hidden"
        >
          <FaBars size={20} />
        </button>
      )}

      {/* Sidebar */}
      {isMobile ? (
        sidebarOpen && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setSidebarOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60" />
            <div
              className="absolute top-0 left-0 h-full w-64"
              onClick={(e) => e.stopPropagation()}
            >
              <Sidebar isOpen={true} onNav={handleSidebarNav} />
            </div>
          </div>
        )
      ) : (
        <div className="fixed top-0 left-0 h-full w-64 z-20">
          <Sidebar
            isOpen={true}
            onNav={handleSidebarNav}
            activeKey={activeView === "list" ? "lawyers" : activeView}
          />
        </div>
      )}

      {/* Main */}
      <div
        className={`flex-1 p-4 md:p-8 ${!isMobile ? "ml-64" : ""} relative z-10`}
      >
        <h1 className="page-title">
  {activeView === "assigned" ? "Assigned Lawyer" : "Select Your Lawyer"}
</h1>


        <div className="dashboard-content">
          {/* ======== LIST VIEW ======== */}
          {activeView === "list" && (
            <>
              <FilterBar onFilterChange={handleFilterChange} />

              <div className="lawyer-list">
                {filteredLawyers.map((lawyer) => (
                  <motion.div
                    key={lawyer.id}
                    className="lawyer-card"
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 0 30px rgba(168, 85, 247, 0.7)",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Left Image */}
                    <div className="lawyer-img">
                      <img src={lawyer.image} alt={lawyer.name} />
                    </div>

                    {/* Right Info */}
                    <div className="lawyer-info">
                      <h2>{lawyer.name}</h2>
                      <p className="lawyer-type">{lawyer.type} Lawyer</p>
                      <p className="experience">{lawyer.experience} Years Experience</p>
                      <p className="specialization">
                        Specialization: {lawyer.specialization || "Corporate Law"}
                      </p>
                      <p className="email">
                        Email: {lawyer.email || "john.smith@lawfirm.com"}
                      </p>
                      <p className="bio">
                        {lawyer.bio ||
                          "Expert in handling complex cases. Passionate about client success and delivering results."}
                      </p>

                      <div className="rating">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={i < lawyer.rating ? "star active" : "star"}
                          />
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-3 flex gap-3 flex-wrap">
                        {/* Select → Assign */}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="select-btn"
                          onClick={() => handleSelect(lawyer)}
                        >
                          Select
                        </motion.button>

                        {/* Show Profile → Navigate */}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="profile-btn"
                          onClick={() => navigate(`/dashboard/lawyer/${lawyer.id}`)}
                        >
                          Show Profile
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {/* ======== ASSIGNED VIEW ======== */}
          {activeView === "assigned" && <AssignedLawyer />}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
