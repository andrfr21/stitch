import { motion } from "framer-motion";
import { type Message } from "../../store/useSessionStore";
import { useSessionStore } from "../../store/useSessionStore";

interface Props {
  message: Message;
  isLast: boolean;
}

export function ChatMessage({ message, isLast }: Props) {
  const sendMessage = useSessionStore(s => s.sendMessage);
  const isLoading = useSessionStore(s => s.isLoading);
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 12 : -12, y: 4 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mb-4"
    >
      <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
        {!isUser && (
          <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, flexShrink: 0, color: "var(--text-secondary)",
          }}>◆</div>
        )}
        <div style={{
          maxWidth: "75%",
          background: isUser ? "var(--text-primary)" : "rgba(255,255,255,0.05)",
          color: isUser ? "#080808" : "var(--text-primary)",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.08)",
          borderRadius: isUser ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
          padding: "10px 14px",
          fontSize: 14,
          lineHeight: 1.55,
        }}>
          {message.content}
        </div>
      </div>

      {/* Quick reply chips — only on last AI message when not loading */}
      {!isUser && isLast && !isLoading && message.quick_replies && message.quick_replies.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="flex flex-wrap gap-2 mt-2 ml-10"
        >
          {message.quick_replies.map((qr, i) => (
            <button
              key={i}
              onClick={() => sendMessage(qr)}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "var(--text-secondary)",
                borderRadius: 20,
                padding: "5px 12px",
                fontSize: 12,
                cursor: "pointer",
                transition: "all 0.15s ease",
                fontFamily: "DM Sans, sans-serif",
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.4)";
                (e.target as HTMLButtonElement).style.color = "var(--text-primary)";
              }}
              onMouseLeave={e => {
                (e.target as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.15)";
                (e.target as HTMLButtonElement).style.color = "var(--text-secondary)";
              }}
            >
              {qr}
            </button>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
