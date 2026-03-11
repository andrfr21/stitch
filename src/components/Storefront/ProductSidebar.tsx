import { AnimatePresence, motion } from "framer-motion";
import { useSessionStore } from "../../store/useSessionStore";
import { ProductCard } from "./ProductCard";
import { HeroHeadline } from "./HeroHeadline";

function SkeletonCard({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.1 }}
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <div style={{ aspectRatio: "3/4", background: "rgba(255,255,255,0.04)", animation: "pulse 1.5s ease-in-out infinite" }} />
      <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ height: 10, width: "40%", background: "rgba(255,255,255,0.04)", borderRadius: 4 }} />
        <div style={{ height: 14, width: "80%", background: "rgba(255,255,255,0.04)", borderRadius: 4 }} />
      </div>
    </motion.div>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0 12px" }}>
      <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
      <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)" }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
    </div>
  );
}

export function ProductSidebar() {
  const visibleProducts = useSessionStore(s => s.visibleProducts);
  const productsToShow = useSessionStore(s => s.productsToShow);
  const isLoading = useSessionStore(s => s.isLoading);
  const hasStarted = useSessionStore(s => s.hasStarted);
  const section_label = useSessionStore(s => s.storefront.section_label);

  if (!hasStarted) return null;

  const cols = productsToShow === 1 ? 1 : productsToShow === 3 ? 1 : 2;
  const firstGroup = productsToShow === 6 ? visibleProducts.slice(0, 3) : visibleProducts;
  const secondGroup = productsToShow === 6 ? visibleProducts.slice(3) : [];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        width: productsToShow === 6 ? 400 : 240,
        flexShrink: 0,
        borderLeft: "1px solid var(--border)",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.4s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <HeroHeadline />

      <div style={{ padding: "0 16px 24px", flex: 1 }}>
        {/* Skeleton while loading first load */}
        {isLoading && !visibleProducts.length && (
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
            {Array.from({ length: productsToShow || 1 }).map((_, i) => (
              <SkeletonCard key={i} index={i} />
            ))}
          </div>
        )}

        {/* First group */}
        <motion.div layout style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
          <AnimatePresence mode="popLayout">
            {firstGroup.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Section label + second group (6 products) */}
        {secondGroup.length > 0 && (
          <>
            {section_label && <SectionLabel label={section_label} />}
            <motion.div layout style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 12 }}>
              <AnimatePresence mode="popLayout">
                {secondGroup.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i + 3} />
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
