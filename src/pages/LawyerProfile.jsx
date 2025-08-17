// src/pages/LawyerProfile.jsx
import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashNav from "../Components/DashNav";
import useIsMobile from "../hooks/useIsMobile";

import { lawyers as DATA } from "../data/lawyers";
import {
  Award, GraduationCap, MapPin, IndianRupee, Briefcase,
  ShieldCheck, PlayCircle, Download, Mail // <- removed Phone, MessageCircle
} from "lucide-react";

const VideoModal = ({ open, onClose, src, title }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[2000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gray-900 w-full max-w-3xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl" onClick={(e)=>e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
          <h3 className="text-white font-semibold">{title || "Intro Video"}</h3>
          <button onClick={onClose} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-sm">Close</button>
        </div>
        <div className="aspect-video bg-black">
          {src ? (
            <iframe title={title || "Intro Video"} src={src} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
          ) : (
            <div className="w-full h-full grid place-items-center text-gray-400 text-sm">No video</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function LawyerProfile() {
  const isMobile = useIsMobile();

  const { id } = useParams();
  const navigate = useNavigate();

  const normalize = (raw, idForFallback) => {
    if (!raw) {
      return {
        id: idForFallback,
        name: "Lawyer Name",
        category: "Specialization",
        education: "",
        experienceYears: 0,
        location: "City",
        fee: 0,
        casesWon: 0,
        achievements: [],
        degrees: [],
        videos: [],
        signature: "/images/signature.png",
        profileImg: "https://placehold.co/200x200?text=Lawyer",
        description: "",
      };
    }
    return {
      ...raw,
      category: raw.type ?? raw.category ?? "Specialization",
      education: raw.education ?? "",
      experienceYears: raw.experience ?? raw.experienceYears ?? 0,
      location: raw.location ?? "City",
      fee: raw.price ?? raw.fee ?? 0,
      casesWon: raw.casesWon ?? 0,
      achievements: raw.achievements ?? [],
      degrees: raw.degrees ?? [],
      videos: raw.videos ?? [],
      signature: raw.signature ?? "/images/signature.png",
      profileImg: raw.image ?? raw.profileImg ?? "https://placehold.co/200x200?text=Lawyer",
      description: raw.bio ?? raw.description ?? "",
    };
  };

  const lawyer = useMemo(() => {
    const raw = DATA.find(l => String(l.id) === String(id));
    return normalize(raw, id);
  }, [id]);

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", urgency: "normal" });
  const [sending, setSending] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      console.log("Immediate Contact:", { lawyerId: lawyer.id, ...form });
      alert("Request sent. The lawyer will contact you shortly.");
      setForm({ name: "", email: "", phone: "", message: "", urgency: "normal" });
    } finally {
      setSending(false);
    }
  };

  return (
<div className="p-5 md:p-8 min-h-screen bg-gray-900 text-gray-100 pb-[88px] md:pb-0">
      <DashNav />
      <div className="h-20 md:h-20" />

      {/* Header Card */}
      <div className="bg-gray-800/70 border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex items-start gap-6">
          <img src={lawyer.profileImg} alt={lawyer.name} className="w-24 h-24 md:w-28 md:h-28 rounded-full ring-4 ring-purple-500/30 object-cover" />
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{lawyer.name}</h1>
            <p className="text-purple-400 mt-0.5">{lawyer.category}</p>

            <div className="flex flex-wrap gap-2 mt-3 text-sm text-gray-300">
              {lawyer.education && (
                <span className="inline-flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                  <GraduationCap className="w-4 h-4" />{lawyer.education}
                </span>
              )}
              <span className="inline-flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                <Briefcase className="w-4 h-4" />{lawyer.experienceYears} years
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                <MapPin className="w-4 h-4" />{lawyer.location}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                <IndianRupee className="w-4 h-4" />Fee: ₹{lawyer.fee}
              </span>
            </div>

            {lawyer.description && (
              <p className="mt-3 text-gray-300/90">{lawyer.description}</p>
            )}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Left */}
        <section className="md:col-span-2 space-y-6">
          <div className="bg-gray-800/70 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-sm text-gray-400">Total cases won</p>
                <p className="text-3xl font-extrabold tracking-tight">{lawyer.casesWon}</p>
              </div>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1 bg-emerald-500/15 text-emerald-300 px-3 py-1 rounded-full text-sm">
                  <ShieldCheck className="w-4 h-4" />Verified
                </span>
                {!!lawyer.videos?.length && (
                  <button onClick={() => setShowVideo(true)} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full text-sm">
                    <PlayCircle className="w-4 h-4" /> Watch Intro
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gray-800/70 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-300" /> Achievements
            </h2>
            {lawyer.achievements?.length ? (
              <ul className="mt-3 space-y-2">
                {lawyer.achievements.map((a, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-200 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-300 mt-0.5" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-gray-400">No achievements listed.</p>
            )}
          </div>

          <div className="bg-gray-800/70 border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-3">Documents & Media</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {(lawyer.degrees || []).map((d, i) => (
                <a key={i} href={d.link} className="group rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{d.name}</span>
                    <Download className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                  </div>
                  <span className="text-xs text-gray-400">{d.size}</span>
                </a>
              ))}
              {!!lawyer.videos?.length && (
                <button onClick={() => setShowVideo(true)} className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 p-3 flex flex-col gap-2 text-left">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{lawyer.videos[0].name || "Intro Video"}</span>
                    <PlayCircle className="w-4 h-4 opacity-70" />
                  </div>
                  <span className="text-xs text-gray-400">~1 min overview</span>
                </button>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-300">Signature</h3>
              <img src={lawyer.signature} alt="signature" className="w-44 mt-2 rounded-md border border-white/10 bg-white/5 p-2" />
            </div>
          </div>
        </section>

        {/* Right */}
        <aside className="md:sticky md:top-6">
          <div className="bg-gray-800/70 border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-center">Immediate Contact</h2>

            {/* Removed Start Chat / Call buttons */}

            <form onSubmit={submit} className="mt-5 space-y-4 text-[15px]"> {/* bigger base text */}
              <label className="block text-sm text-gray-300">
                Your Name
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Enter your name"
                  className="mt-1 w-full p-3 rounded-xl bg-gray-700/80 border border-white/10 outline-none focus:border-purple-400/60 placeholder:text-gray-400"
                  required
                />
              </label>

              <label className="block text-sm text-gray-300">
                Email
                <div className="flex items-center gap-2 mt-1">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                    className="flex-1 p-3 rounded-xl bg-gray-700/80 border border-white/10 outline-none focus:border-purple-400/60 placeholder:text-gray-400"
                    required
                  />
                </div>
              </label>

              <label className="block text-sm text-gray-300">
                Phone
                <input
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  placeholder="Enter your phone no."
                  className="mt-1 w-full p-3 rounded-xl bg-gray-700/80 border border-white/10 outline-none focus:border-purple-400/60 placeholder:text-gray-400"
                  required
                />
              </label>

              <label className="block text-sm text-gray-300">
                Brief Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  rows={4}
                  placeholder="Describe your issue briefly…"
                  className="mt-1 w-full p-3 rounded-xl bg-gray-700/80 border border-white/10 outline-none focus:border-purple-400/60 resize-y placeholder:text-gray-400"
                />
              </label>

              <label className="block text-sm text-gray-300">
                Urgency
                <select
                  name="urgency"
                  value={form.urgency}
                  onChange={update}
                  className="mt-1 w-full p-3 rounded-xl bg-gray-700/80 border border-white/10 outline-none focus:border-purple-400/60"
                >
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </label>

              <button
                disabled={sending}
                className="w-full mt-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-60 py-3 rounded-2xl font-semibold text-base"
              >
                {sending ? "Sending…" : "Submit"}
              </button>
            </form>
          </div>
        </aside>
      </div>

      <VideoModal
        open={showVideo}
        onClose={() => setShowVideo(false)}
        src={lawyer.videos?.[0]?.embed}
        title={lawyer.videos?.[0]?.name}
      />
      {/* Mobile bottom safe-space */}
<div className="h-[calc(env(safe-area-inset-bottom,0px)+50px)] md:hidden" />

    </div>
  );
}
