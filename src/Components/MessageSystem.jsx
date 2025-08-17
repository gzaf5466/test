import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft, Phone, Video, MoreVertical,
  Search, Paperclip, Send, CheckCheck
} from "lucide-react";
import "../styles/MessageSystem.css"; // ✅ Correct CSS
import useIsMobile from "../hooks/useIsMobile";
import { useNavigate } from "react-router-dom";  // 👈 add this


const lawyers = [
  {
    id: "adv_priya",
    name: "Adv. Priya Sharma",
    subtitle: "online • replies fast",
    avatar: "/assets/placeholder-avatar.png",
    messages: [
      { id: 1, from: "them", text: "Hello! How can I help today?", at: "10:05" },
      { id: 2, from: "me", text: "Need advice on a property dispute.", at: "10:06" },
    ],
  },
  {
    id: "adv_rohan",
    name: "Adv. Rohan Mehta",
    subtitle: "last seen 2m ago",
    avatar: "/assets/placeholder-avatar.png",
    messages: [{ id: 1, from: "them", text: "Sending draft shortly.", at: "09:11" }],
  },
  {
    id: "adv_kavya",
    name: "Adv. Kavya Iyer",
    subtitle: "online",
    avatar: "/assets/placeholder-avatar.png",
    messages: [],
  },
];

export default function MessageSystem() {
  const [activeChat, setActiveChat] = useState(null);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef(null);
  const isMobile = useIsMobile();
  const navigate = useNavigate();  // 👈 Hook for navigation
const currentUserId = "me"; // TODO: replace with your real logged-in user id

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeChat]);

  const send = () => {
    if (!draft.trim() || !activeChat) return;
    const newMsg = {
      id: Date.now(),
      from: "me",
      text: draft,
      at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    activeChat.messages.push(newMsg);
    setDraft("");
    setActiveChat({ ...activeChat });
    setTimeout(() => {
      if (scrollRef.current)
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, 100);
  };

  return (
    <div className="msg-wrap">
      {/* Sidebar */}
      {(!isMobile || !activeChat) && (
        <aside className="msg-sidebar">
          <div className="msg-header">Chats</div>
          <div className="msg-search">
            <Search size={16} />
            <input placeholder="Search chats" />
          </div>
          <div className="msg-list">
            {lawyers.map((l) => (
              <div
                key={l.id}
                className={`msg-item ${activeChat?.id === l.id ? "active" : ""}`}
                onClick={() => setActiveChat(l)}
              >
                <img src={l.avatar} alt={l.name} className="msg-ava" />
                <div>
                  <div className="msg-name">{l.name}</div>
                  <div className="msg-last">
                    {l.messages.slice(-1)[0]?.text || l.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Thread */}
      {(!isMobile || activeChat) && (
        <section className="msg-thread">
          {activeChat ? (
            <>
              <div className="msg-topbar">
                <div className="msg-peer">
                  {isMobile && (
                    <button
                      className="back-btn"
                      onClick={() => setActiveChat(null)}
                    >
                      <ArrowLeft size={20} />
                    </button>
                  )}
                  <img src={activeChat.avatar} alt={activeChat.name} className="msg-ava" />
                  <div>
                    <div className="msg-name">{activeChat.name}</div>
                    <div className="msg-peer-sub">{activeChat.subtitle}</div>
                  </div>
                </div>
                <div className="msg-actions">
  <button onClick={() => navigate("/dashboard/call/active")}>
    <Phone size={20} />
  </button>
  <button
  className="msg-icon video"
  onClick={() => {
    if (!activeChat) return;
    // roomId = sorted pair => same for both ends
    const roomId = [currentUserId, activeChat.id].sort().join("_");
    navigate(`/video-call/${roomId}`);
  }}
>
  <Video size={20} />
</button>
  <button onClick={() => alert("More options menu coming soon!")}>
    <MoreVertical size={20} />
  </button>
</div>
              </div>

              <div className="msg-body" ref={scrollRef}>
  {activeChat.messages.map((m) => (
    <div key={m.id} className={`msg-bubble ${m.from}`}>
      {m.type === "image" ? (
        <img
          src={m.fileUrl}
          alt={m.fileName}
          style={{ maxWidth: "220px", borderRadius: "10px" }}
        />
      ) : m.type === "file" ? (
        <div>📎 {m.fileName}</div>
      ) : (
        <div>{m.text}</div>
      )}
      <div className="msg-meta">
        {m.at} {m.from === "me" && <CheckCheck size={12} />}
      </div>
    </div>
  ))}
</div>


              {/* Composer */}
<div className="msg-composer">
  {/* Attachment Button */}
  <label htmlFor="file-upload" className="msg-btn">
    <Paperclip size={18} />
  </label>
  <input
    type="file"
    id="file-upload"
    style={{ display: "none" }}
    onChange={(e) => {
      const file = e.target.files[0];
      if (file && activeChat) {
        let newMsg;

        if (file.type.startsWith("image/")) {
          // ✅ Image preview
          const imgUrl = URL.createObjectURL(file);
          newMsg = {
            id: Date.now(),
            from: "me",
            type: "image",
            fileUrl: imgUrl,
            fileName: file.name,
            at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
        } else {
          // ✅ Other file
          newMsg = {
            id: Date.now(),
            from: "me",
            type: "file",
            fileName: file.name,
            at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
        }

        activeChat.messages.push(newMsg);
        setActiveChat({ ...activeChat });
      }
    }}
  />

  {/* ✅ Text Input */}
  <input
    className="msg-input"
    placeholder="Type a message"
    value={draft}
    onChange={(e) => setDraft(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && send()}
  />

  {/* Send Button */}
  <button className="msg-btn send" onClick={send}>
    <Send size={18} />
  </button>
</div>


            </>
          ) : (
            <div className="msg-empty">Select a chat to start messaging</div>
          )}
        </section>
      )}
    </div>
  );
}
