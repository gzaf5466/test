// src/Components/PeerVideoCall.jsx
import React, { useEffect, useRef, useState } from "react";
import Peer from "peerjs";
import { useParams } from "react-router-dom";

export default function PeerVideoCall() {
  const { roomId } = useParams(); // e.g. "adv_priya_me"
  const myVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const peerRef = useRef(null);
  const callRef = useRef(null);
  const streamRef = useRef(null);
  const retryTimerRef = useRef(null);

  // --- Assign role A or B ---
  const roleKey = `peer-role:${roomId}`;
  let role = localStorage.getItem(roleKey);

  if (!role) {
    role = "a"; // first user
    localStorage.setItem(roleKey, role);
  } else if (role === "a") {
    role = "b";
    localStorage.setItem(roleKey, role);
  }

  const myPeerId = `${roomId}-${role}`;
  const remotePeerId = `${roomId}-${role === "a" ? "b" : "a"}`;

  useEffect(() => {
    let mounted = true;

    async function init() {
      console.log("🎥 Requesting local media...");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (!mounted) return;
      streamRef.current = stream;

      if (myVideoRef.current) {
        myVideoRef.current.srcObject = stream;
        myVideoRef.current.muted = true;
        myVideoRef.current.onloadedmetadata = () => {
          myVideoRef.current.play().catch((err) =>
            console.error("My video play failed:", err)
          );
        };
      }

      console.log("🔌 Creating peer with ID:", myPeerId);
      const peer = new Peer(myPeerId, {
        host: "localhost",
        port: 9000,
        path: "/peerjs",
      });
      peerRef.current = peer;

      // 3) Incoming call
      peer.on("call", (incoming) => {
        console.log("📞 Incoming call from", incoming.peer);
        callRef.current = incoming;
        incoming.answer(stream);

        incoming.on("stream", (remote) => {
          console.log("✅ Remote stream received:", remote);
          if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = remote;
            remoteVideoRef.current.onloadedmetadata = () => {
              remoteVideoRef.current
                .play()
                .catch((err) => console.error("Remote play failed:", err));
            };
          }
        });

        incoming.on("close", () => {
          console.log("❌ Call closed by remote");
          callRef.current = null;
        });
      });

      peer.on("open", () => {
        console.log("✅ Peer open:", myPeerId);
        if (role === "a") {
          console.log("📤 Dialing remote peer:", remotePeerId);
          dial(remotePeerId, stream);
        }
      });

      peer.on("error", (err) => {
        console.warn("⚠️ Peer error:", err);
        if (role === "a" && !callRef.current) {
          retryTimerRef.current = setTimeout(
            () => dial(remotePeerId, stream),
            2000
          );
        }
      });
    }

    init();

    return () => {
      mounted = false;
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
      if (callRef.current) callRef.current.close();
      if (peerRef.current) peerRef.current.destroy();
      streamRef.current?.getTracks()?.forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

  function dial(remoteId, stream) {
    try {
      console.log("☎️ Trying to dial:", remoteId);
      const c = peerRef.current?.call(remoteId, stream);
      if (!c) {
        console.log("❌ Dial failed, retrying...");
        retryTimerRef.current = setTimeout(
          () => dial(remoteId, stream),
          2000
        );
        return;
      }
      callRef.current = c;

      c.on("stream", (remote) => {
        console.log("✅ Remote stream received (dial):", remote);
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = remote;
          remoteVideoRef.current.onloadedmetadata = () => {
            remoteVideoRef.current
              .play()
              .catch((err) => console.error("Remote play failed:", err));
          };
        }
      });

      c.on("error", (err) => {
        console.warn("⚠️ Call error:", err);
        retryTimerRef.current = setTimeout(
          () => dial(remoteId, stream),
          2000
        );
      });

      c.on("close", () => {
        console.log("❌ Call closed");
        callRef.current = null;
      });
    } catch (err) {
      console.error("Dial exception:", err);
      retryTimerRef.current = setTimeout(() => dial(remoteId, stream), 2000);
    }
  }

  // --- Toggle mic/cam ---
  const toggleMic = () => {
    const next = !micOn;
    setMicOn(next);
    streamRef.current?.getAudioTracks()?.forEach((t) => (t.enabled = next));
  };

  const toggleCam = () => {
    const next = !camOn;
    setCamOn(next);
    streamRef.current?.getVideoTracks()?.forEach((t) => (t.enabled = next));
  };

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={toggleMic}>{micOn ? "Mic On" : "Mic Off"}</button>
        <button onClick={toggleCam}>{camOn ? "Video On" : "Video Off"}</button>
        <span style={{ opacity: 0.7, marginLeft: 12 }}>
          Room: <b>{roomId}</b> &nbsp;|&nbsp; You are:{" "}
          <b>{role.toUpperCase()}</b>
        </span>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>🧑 You</div>
          <video
            ref={myVideoRef}
            playsInline
            autoPlay
            style={{
              width: "100%",
              maxWidth: 800,
              background: "#000",
              borderRadius: 8,
            }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>
            👥 Connected User
          </div>
          <video
            ref={remoteVideoRef}
            playsInline
            autoPlay
            style={{
              width: "100%",
              maxWidth: 800,
              background: "#000",
              borderRadius: 8,
            }}
          />
        </div>
      </div>
    </div>
  );
}
