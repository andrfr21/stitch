import { NavLink } from "react-router-dom";

export function TopNav() {
  return (
    <header style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      height: 56,
      borderBottom: "1px solid var(--border)",
      background: "rgba(8,8,8,0.9)",
      backdropFilter: "blur(20px)",
      flexShrink: 0,
      zIndex: 10,
    }}>
      <span style={{
        fontFamily: "Playfair Display, serif",
        fontSize: 18,
        fontWeight: 400,
        color: "var(--text-primary)",
        letterSpacing: "0.04em",
      }}>
        ◆ STITCH
      </span>

      <nav style={{ display: "flex", gap: 4 }}>
        {[
          { to: "/", label: "Storefront" },
          { to: "/admin", label: "Insights" },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            style={({ isActive }) => ({
              padding: "6px 14px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              color: isActive ? "var(--text-primary)" : "var(--text-muted)",
              background: isActive ? "rgba(255,255,255,0.07)" : "transparent",
              border: isActive ? "1px solid var(--border-bright)" : "1px solid transparent",
              textDecoration: "none",
              transition: "all 0.15s ease",
              fontFamily: "DM Sans, sans-serif",
            })}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <span style={{
        display: "flex", alignItems: "center", gap: 6,
        fontSize: 11, color: "var(--accent-green)",
        background: "rgba(123,200,123,0.08)",
        border: "1px solid rgba(123,200,123,0.2)",
        borderRadius: 20, padding: "4px 10px",
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-green)", display: "inline-block" }} />
        Live Demo
      </span>
    </header>
  );
}
