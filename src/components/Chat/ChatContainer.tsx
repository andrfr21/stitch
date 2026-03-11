import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useSessionStore } from "../../store/useSessionStore";
import { ChatMessage } from "./ChatMessage";
import { TypingIndicator } from "./TypingIndicator";

const SUGGESTIONS = [
  "Premium jacket for a wedding ~€200",
  "Gift for her, something elegant",
  "Casual everyday look under €100",
];

export function ChatContainer() {
  const messages = useSessionStore(s => s.messages);
  const isLoading = useSessionStore(s => s.isLoading);
  const hasStarted = useSessionStore(s => s.hasStarted);
  const sendMessage = useSessionStore(s => s.sendMessage);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (!hasStarted) {
    return (
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        gap: 24,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center" }}
        >
          <div style={{ fontSize: 24, marginBottom: 24, color: "var(--text-secondary)" }}>◆</div>
          <h1 style={{
            fontFamily: "Playfair Display, serif",
            fontSize: "clamp(24px, 4vw, 36px)",
            fontWeight: 400,
            color: "var(--text-primary)",
            marginBottom: 12,
            lineHeight: 1.2,
          }}>
            What are you looking for?
          </h1>
          <p style={{
            fontSize: 15,
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            maxWidth: 360,
          }}>
            Describe your style, occasion, or budget and watch the store build itself for you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 480 }}
        >
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => sendMessage(s)}
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
                borderRadius: 20,
                padding: "8px 16px",
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.15s ease",
                fontFamily: "DM Sans, sans-serif",
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.borderColor = "var(--border-bright)";
                (e.target as HTMLButtonElement).style.color = "var(--text-primary)";
              }}
              onMouseLeave={e => {
                (e.target as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.target as HTMLButtonElement).style.color = "var(--text-secondary)";
              }}
            >
              {s}
            </button>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{
      flex: 1,
      overflowY: "auto",
      padding: "24px 16px 8px",
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {messages.map((msg, i) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            isLast={i === messages.length - 1}
          />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
