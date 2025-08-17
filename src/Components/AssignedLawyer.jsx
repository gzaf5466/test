import React, { useEffect, useState } from "react";
import { getAssignedLawyer, clearAssignedLawyer } from "../utils/assignedLawyer";
import { useNavigate } from "react-router-dom";
export default function AssignedLawyer({ onChat, onCall, className = "" }) {
  const [lawyer, setLawyer] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLawyer(getAssignedLawyer());
    // keep in sync if changed in other tabs/components
    const onStorage = (e) => {
      if (e.key === "assignedLawyer") setLawyer(getAssignedLawyer());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!lawyer) {
    return (
      <div className={`p-6 text-white ${className}`}>
        <h2 className="text-xl font-semibold mb-2">Assigned Lawyer</h2>
        <p className="opacity-80">No lawyer assigned yet.</p>
        <p className="text-sm opacity-70 mt-1">
          Go to <strong>Find Lawyers</strong> and tap <em>Select</em> on a lawyer.
        </p>
      </div>
    );
  }

  return (
    <div className={`p-6 text-white ${className}`}>
      <h2 className="text-xl font-semibold mb-4">Your Assigned Lawyer</h2>
      <div className="bg-[#1f2430] border border-white/10 rounded-2xl p-5 flex gap-5 items-center">
        <img
          src={lawyer.avatar || lawyer.image || "https://via.placeholder.com/96"}
          alt={lawyer.name}
          className="w-24 h-24 rounded-xl object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold">{lawyer.name}</h3>
            {lawyer.rating ? (
              <span className="text-xs px-2 py-0.5 rounded bg-white/10">⭐ {lawyer.rating}</span>
            ) : null}
          </div>
          <p className="opacity-80">
            {(lawyer.practiceArea || lawyer.type || "Law")} • {lawyer.experience || 0} yrs
          </p>
          <p className="opacity-70">City: {lawyer.city || lawyer.location || "—"} • Fee: ₹{lawyer.fee || lawyer.price || "—"}</p>
          <div className="mt-4 flex gap-2">
            <button className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700" onClick={() => navigate(`/dashboard/chat?with=${encodeURIComponent(lawyer.id)}`)}>
              Message
            </button>
            <button className="px-4 py-2 rounded border border-white/20 hover:bg-white/5" onClick={() => onCall?.(lawyer)}>
              Call
            </button>
            <button
              className="ml-auto px-3 py-2 rounded bg-rose-600/90 hover:bg-rose-700"
              onClick={() => { clearAssignedLawyer(); setLawyer(null); }}
              title="Unassign"
            >
              Change
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
