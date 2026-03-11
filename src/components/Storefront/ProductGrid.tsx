import { AnimatePresence, motion } from "framer-motion";
import { useSessionStore } from "../../store/useSessionStore";
import { ProductCard } from "./ProductCard";

function SkeletonCard() {
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 12,
      overflow: "hidden",
    }}>
      <div style={{
        aspectRatio: "3/4",
        background: "rgba(255,255,255,0.04)",
        animation: "pulse 1.5s ease-in-out infinite",
      }} />
      <div style={{ padding: "12px 14px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ height: 10, width: "40%", background: "rgba(255,255,255,0.04)", borderRadius: 4, animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ height: 14, width: "80%", background: "rgba(255,255,255,0.04)", borderRadius: 4, animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ height: 14, width: "50%", background: "rgba(255,255,255,0.04)", borderRadius: 4, animation: "pulse 1.5s ease-in-out infinite" }} />
      </div>
    </div>
  );
}

export function ProductGrid() {
  const visibleProducts = useSessionStore(s => s.visibleProducts);
  const productsToShow = useSessionStore(s => s.productsToShow);
  const isLoading = useSessionStore(s => s.isLoading);
  const hasStarted = useSessionStore(s => s.hasStarted);
  const section_label = useSessionStore(s => s.storefront.section_label);

  if (!hasStarted) return null;

  const gridStyle = {
    display: "grid",
    gap: 16,
    gridTemplateColumns:
      productsToShow === 1 ? "minmax(0, 260px)"
      : productsToShow === 3 ? "repeat(3, 1fr)"
      : "repeat(3, 1fr)",
    justifyContent: productsToShow === 1 ? "center" : "stretch",
    padding: "0 24px 16px",
    maxWidth: 900,
    margin: "0 auto",
    width: "100%",
  } as const;

  if (isLoading && !visibleProducts.length) {
    return (
      <div style={gridStyle}>
        {Array.from({ length: productsToShow || 1 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  const firstRow = visibleProducts.slice(0, 3);
  const secondRow = visibleProducts.slice(3, 6);

  return (
    <div style={{ padding: "0 24px 16px", maxWidth: 900, margin: "0 auto", width: "100%" }}>
      {/* First row */}
      <motion.div layout style={{
        display: "grid",
        gap: 16,
        gridTemplateColumns: productsToShow === 1 ? "minmax(0, 260px)" : "repeat(3, 1fr)",
        justifyContent: productsToShow === 1 ? "center" : "stretch",
      }}>
        <AnimatePresence mode="popLayout">
          {firstRow.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Section label between rows */}
      {secondRow.length > 0 && section_label && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            margin: "20px 0 16px",
          }}
        >
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          <span style={{
            fontSize: 10,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}>
            {section_label}
          </span>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </motion.div>
      )}

      {/* Second row */}
      {secondRow.length > 0 && (
        <motion.div layout style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(3, 1fr)" }}>
          <AnimatePresence mode="popLayout">
            {secondRow.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i + 3} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
