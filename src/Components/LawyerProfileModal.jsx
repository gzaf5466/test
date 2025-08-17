import React from "react";

export default function LawyerProfileModal({ lawyer, onClose, onAssign }) {
  if (!lawyer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Panel */}
      <div className="relative z-10 w-[95%] max-w-2xl bg-[#101423] text-white rounded-2xl border border-white/10 p-6 shadow-xl">
        <div className="flex items-start gap-5">
          <img
            src={lawyer.image}
            alt={lawyer.name}
            className="w-28 h-28 rounded-xl object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">{lawyer.name}</h2>
              <button
                className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/15"
                onClick={onClose}
              >
                Close
              </button>
            </div>
            <p className="opacity-80 mt-1">
              {lawyer.type} • {lawyer.experience} yrs
            </p>
            <p className="opacity-70">
              {lawyer.location} • Fee: ₹{lawyer.price}
            </p>

            <div className="mt-3 text-sm opacity-90">{lawyer.bio}</div>

            <div className="mt-5 flex gap-3">
              <button
                className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-700"
                onClick={() => onAssign(lawyer)}
              >
                Assign This Lawyer
              </button>
              <button
                className="px-4 py-2 rounded border border-white/20 hover:bg-white/5"
                onClick={onClose}
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
