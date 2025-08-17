// Lightweight chat/call store using localStorage + pub/sub

const LS = "advocate_hist_v1";

function read() {
  try { return JSON.parse(localStorage.getItem(LS)) || { threads:{}, calls:[], contacts:[] }; }
  catch { return { threads:{}, calls:[], contacts:[] }; }
}
function write(v) {
  try { localStorage.setItem(LS, JSON.stringify(v)); } catch {}
}

let state = read();
const subs = new Set();

function notify() { subs.forEach(fn => fn()); }

const History = {
  // ---- pub/sub ----
  subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },

  // ---- messages ----
  getMessages(peerId) {
    return state.threads[peerId] || [];
  },
  addMessage(peerId, { from, text, kind = "text" }) {
    const arr = state.threads[peerId] || [];
    arr.push({
      id: Date.now() + "_" + Math.random().toString(16).slice(2),
      from, text, kind,
      at: new Date().toISOString(),
    });
    state.threads[peerId] = arr;
    write(state); notify();
  },

  // ---- calls ----
  getCalls() { return state.calls || []; },
  addCall({ peerId, type = "audio", direction = "out", status = "completed", startedAt, endedAt }) {
    const durationSec = startedAt && endedAt ? Math.max(0, Math.round((endedAt - startedAt)/1000)) : 0;
    state.calls.unshift({
      id: Date.now() + "_" + Math.random().toString(16).slice(2),
      peerId, type, direction, status,
      startedAt: startedAt || Date.now(),
      endedAt: endedAt || null,
      durationSec,
    });
    write(state); notify();
  },

  // ---- contacts (optional; lets Messages show dynamic people) ----
  getContacts() { return state.contacts || []; },
  upsertContact(c) {
    const idx = (state.contacts || []).findIndex(x => x.id === c.id);
    if (idx >= 0) state.contacts[idx] = { ...state.contacts[idx], ...c };
    else { (state.contacts ||= []).push(c); }
    write(state); notify();
  },
};

export default History;
