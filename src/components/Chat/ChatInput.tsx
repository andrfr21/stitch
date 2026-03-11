import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { ArrowUp } from "lucide-react";
import { useSessionStore } from "../../store/useSessionStore";

export function ChatInput() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const sendMessage = useSessionStore(s => s.sendMessage);
  const isLoading = useSessionStore(s => s.isLoading);

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [value]);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    sendMessage(trimmed);
    setValue("");
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div style={{
      position: "sticky", bottom: 0,
      borderTop: "1px solid var(--border)",
      background: "rgba(8,8,8,0.85)",
      backdropFilter: "blur(20px)",
      padding: "12px 16px 8px",
    }}>
      <div style={{
        maxWidth: 720,
        margin: "0 auto",
        display: "flex",
        alignItems: "flex-end",
        gap: 10,
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "10px 10px 10px 16px",
        transition: "border-color 0.2s",
      }}
        onFocusCapture={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-bright)";
        }}
        onBlurCapture={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
        }}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type anything..."
          disabled={isLoading}
          rows={1}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "var(--text-primary)",
            fontSize: 14,
            lineHeight: 1.5,
            maxHeight: 120,
            overflowY: "auto",
            opacity: isLoading ? 0.4 : 1,
          }}
        />
        <button
          onClick={submit}
          disabled={!value.trim() || isLoading}
          style={{
            width: 32, height: 32,
            borderRadius: "50%",
            background: value.trim() && !isLoading ? "var(--text-primary)" : "rgba(255,255,255,0.1)",
            border: "none",
            cursor: value.trim() && !isLoading ? "pointer" : "default",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.2s",
            flexShrink: 0,
          }}
        >
          <ArrowUp size={16} color={value.trim() && !isLoading ? "#080808" : "rgba(240,237,232,0.3)"} />
        </button>
      </div>
      <p style={{
        textAlign: "center",
        fontSize: 10,
        color: "var(--text-muted)",
        marginTop: 6,
      }}>
        Powered by GPT-4o · Your data stays private
      </p>
    </div>
  );
}
