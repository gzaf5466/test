export const ASSIGNED_LAWYER_KEY = "assignedLawyer";

export function setAssignedLawyer(lawyer) {
  try { localStorage.setItem(ASSIGNED_LAWYER_KEY, JSON.stringify(lawyer)); } catch {}
}

export function getAssignedLawyer() {
  try {
    const raw = localStorage.getItem(ASSIGNED_LAWYER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function clearAssignedLawyer() {
  try { localStorage.removeItem(ASSIGNED_LAWYER_KEY); } catch {}
}
