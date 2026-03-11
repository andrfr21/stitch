import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useSessionStore, type Insight, type InsightType } from "../store/useSessionStore";

const TYPE_CONFIG: Record<InsightType, { label: string; color: string; bg: string }> = {
  pain_point: { label: "Pain Point", color: "#f87171", bg: "rgba(248,113,113,0.1)" },
  praise: { label: "Praise", color: "#7bc87b", bg: "rgba(123,200,123,0.1)" },
  suggestion: { label: "Suggestion", color: "#60a5fa", bg: "rgba(96,165,250,0.1)" },
};

const MOCK_CHART_DATA = {
  pie: [
    { name: "Pain Points", value: 34, color: "#f87171" },
    { name: "Praise", value: 28, color: "#7bc87b" },
    { name: "Suggestions", value: 18, color: "#60a5fa" },
  ],
  bar: [
    { day: "Mon", pain: 12, praise: 8, suggestion: 5 },
    { day: "Tue", pain: 9, praise: 11, suggestion: 3 },
    { day: "Wed", pain: 15, praise: 6, suggestion: 7 },
    { day: "Thu", pain: 8, praise: 14, suggestion: 4 },
    { day: "Fri", pain: 11, praise: 9, suggestion: 6 },
    { day: "Sat", pain: 7, praise: 13, suggestion: 8 },
    { day: "Sun", pain: 5, praise: 10, suggestion: 3 },
  ],
  tags: [
    { tag: "Delivery & Shipping", count: 47 },
    { tag: "Pricing", count: 23 },
    { tag: "Product Quality", count: 19 },
    { tag: "Gift Wrapping", count: 12 },
    { tag: "Size & Fit", count: 9 },
  ],
};

const STATS = [
  { label: "Live Conversations", value: "1,247", sub: "+12% today" },
  { label: "Insights Captured", value: "—", dynamic: true },
  { label: "Avg Response Time", value: "1.2s", sub: "via Groq" },
  { label: "Active Users", value: "892", sub: "right now" },
];

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 12,
      padding: "16px 20px",
    }}>
      <p style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</p>
      <p style={{ fontSize: 24, fontWeight: 600, color: "var(--text-primary)", fontFamily: "Playfair Display, serif" }}>{value}</p>
      {sub && <p style={{ fontSize: 11, color: "var(--accent-green)", marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

function InsightCard({ insight, onClick, selected }: { insight: Insight; onClick: () => void; selected: boolean }) {
  const cfg = TYPE_CONFIG[insight.type];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      style={{
        background: selected ? "rgba(255,255,255,0.06)" : "var(--bg-elevated)",
        border: `1px solid ${selected ? "var(--border-bright)" : "var(--border)"}`,
        borderRadius: 10,
        padding: "14px 16px",
        cursor: "pointer",
        transition: "all 0.15s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={{
          fontSize: 10, padding: "2px 8px", borderRadius: 12,
          background: cfg.bg, color: cfg.color,
          textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500,
        }}>{cfg.label}</span>
        <span style={{
          fontSize: 10, padding: "2px 8px", borderRadius: 12,
          background: "rgba(255,255,255,0.05)", color: "var(--text-muted)",
          border: "1px solid var(--border)",
        }}>{insight.tag}</span>
      </div>
      <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, fontStyle: "italic" }}>
        "{insight.quote}"
      </p>
      <p style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 8 }}>
        {insight.use_case !== "unknown" ? insight.use_case : ""}{" "}
        · {insight.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </p>
    </motion.div>
  );
}

type Filter = "all" | InsightType;

export default function AdminDashboard() {
  const insights = useSessionStore(s => s.insights);
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Insight | null>(null);

  const filtered = filter === "all" ? insights : insights.filter(i => i.type === filter);

  const liveInsightCount = insights.length || "—";

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>

      {/* Left sidebar: stats + charts */}
      <div style={{
        width: 280,
        flexShrink: 0,
        borderRight: "1px solid var(--border)",
        overflowY: "auto",
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {STATS.map((s, i) => (
            <StatCard
              key={i}
              label={s.label}
              value={s.dynamic ? String(liveInsightCount) : s.value}
              sub={s.sub}
            />
          ))}
        </div>

        {/* Pie chart */}
        <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
          <p style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Insights by Type</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={MOCK_CHART_DATA.pie} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                {MOCK_CHART_DATA.pie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} opacity={0.85} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                itemStyle={{ color: "var(--text-primary)" }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
            {MOCK_CHART_DATA.pie.map(d => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: "var(--text-secondary)" }}>{d.name}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)", marginLeft: "auto" }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar chart */}
        <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
          <p style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Weekly Trend</p>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={MOCK_CHART_DATA.bar} barSize={6} barGap={2}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "rgba(240,237,232,0.3)" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 11 }}
                itemStyle={{ color: "var(--text-primary)" }}
              />
              <Bar dataKey="pain" fill="#f87171" radius={[2, 2, 0, 0]} opacity={0.8} />
              <Bar dataKey="praise" fill="#7bc87b" radius={[2, 2, 0, 0]} opacity={0.8} />
              <Bar dataKey="suggestion" fill="#60a5fa" radius={[2, 2, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top tags */}
        <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
          <p style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Top Tags</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {MOCK_CHART_DATA.tags.map(t => (
              <div key={t.tag} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: "var(--text-secondary)", flex: 1 }}>{t.tag}</span>
                <span style={{ fontSize: 11, color: "var(--text-muted)", background: "rgba(255,255,255,0.05)", padding: "1px 8px", borderRadius: 10 }}>{t.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center: insight feed */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        {/* Filter bar */}
        <div style={{
          display: "flex", gap: 6, padding: "16px 20px",
          borderBottom: "1px solid var(--border)", flexShrink: 0,
        }}>
          {(["all", "pain_point", "praise", "suggestion"] as Filter[]).map(f => {
            const label = f === "all" ? "All" : TYPE_CONFIG[f].label + "s";
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "5px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer",
                  fontFamily: "DM Sans, sans-serif",
                  background: active ? "rgba(255,255,255,0.08)" : "transparent",
                  border: active ? "1px solid var(--border-bright)" : "1px solid var(--border)",
                  color: active ? "var(--text-primary)" : "var(--text-muted)",
                  transition: "all 0.15s ease",
                }}
              >
                {label}
              </button>
            );
          })}
          <span style={{ marginLeft: "auto", fontSize: 12, color: "var(--text-muted)", alignSelf: "center" }}>
            {filtered.length} insight{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Feed */}
        <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>◆</p>
              <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
                No insights yet. Start a conversation on the Storefront.
              </p>
            </div>
          )}
          <AnimatePresence>
            {filtered.map(insight => (
              <InsightCard
                key={insight.id}
                insight={insight}
                onClick={() => setSelected(selected?.id === insight.id ? null : insight)}
                selected={selected?.id === insight.id}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Right: detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, x: 40, width: 0 }}
            animate={{ opacity: 1, x: 0, width: 360 }}
            exit={{ opacity: 0, x: 40, width: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              flexShrink: 0,
              borderLeft: "1px solid var(--border)",
              overflowY: "auto",
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div>
              <p style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Insight Detail</p>
              <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: 20, fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.3 }}>
                {selected.tag}
              </h3>
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span style={{
                fontSize: 11, padding: "3px 10px", borderRadius: 12,
                background: TYPE_CONFIG[selected.type].bg,
                color: TYPE_CONFIG[selected.type].color,
              }}>
                {TYPE_CONFIG[selected.type].label}
              </span>
              {selected.use_case !== "unknown" && (
                <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 12, background: "rgba(255,255,255,0.05)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                  {selected.use_case}
                </span>
              )}
              {selected.price_sensitivity !== "unknown" && (
                <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 12, background: "rgba(255,255,255,0.05)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                  {selected.price_sensitivity} budget
                </span>
              )}
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: 10, padding: 16 }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>Customer quote</p>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, fontStyle: "italic" }}>
                "{selected.quote}"
              </p>
            </div>

            <div style={{ background: "rgba(123,200,123,0.05)", border: "1px solid rgba(123,200,123,0.15)", borderRadius: 10, padding: 16 }}>
              <p style={{ fontSize: 11, color: "var(--accent-green)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>AI Resolution</p>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {selected.type === "pain_point"
                  ? "Consider addressing this friction point with targeted messaging or product improvements."
                  : selected.type === "praise"
                  ? "Amplify this positive signal in marketing materials and social proof."
                  : "Log this suggestion for the product roadmap review."}
              </p>
            </div>

            <button
              onClick={() => setSelected(null)}
              style={{
                background: "rgba(255,255,255,0.06)", border: "1px solid var(--border)",
                color: "var(--text-secondary)", borderRadius: 10, padding: "10px",
                fontSize: 12, cursor: "pointer", fontFamily: "DM Sans, sans-serif",
                marginTop: "auto",
              }}
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
