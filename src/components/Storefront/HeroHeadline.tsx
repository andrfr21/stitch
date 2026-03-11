import { AnimatePresence, motion } from "framer-motion";
import { useSessionStore } from "../../store/useSessionStore";

export function HeroHeadline() {
  const { hero_headline, hero_subline, reassurance } = useSessionStore(s => s.storefront);
  const productsToShow = useSessionStore(s => s.productsToShow);

  if (!productsToShow) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={hero_headline}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ padding: "20px 16px 12px", borderBottom: "1px solid var(--border)" }}
      >
        <h2 style={{
          fontFamily: "Playfair Display, serif",
          fontStyle: "italic",
          fontSize: 18,
          fontWeight: 400,
          color: "var(--text-primary)",
          marginBottom: 4,
          lineHeight: 1.2,
        }}>
          {hero_headline}
        </h2>
        <p style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 4, lineHeight: 1.4 }}>
          {hero_subline}
        </p>
        <p style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.04em" }}>
          {reassurance}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
