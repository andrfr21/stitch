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
        style={{ textAlign: "center", padding: "32px 24px 16px", maxWidth: 720, margin: "0 auto" }}
      >
        <h2 style={{
          fontFamily: "Playfair Display, serif",
          fontStyle: "italic",
          fontSize: "clamp(20px, 3vw, 28px)",
          fontWeight: 400,
          color: "var(--text-primary)",
          marginBottom: 8,
          lineHeight: 1.2,
        }}>
          {hero_headline}
        </h2>
        <p style={{
          fontSize: 13,
          color: "var(--text-secondary)",
          marginBottom: 6,
        }}>
          {hero_subline}
        </p>
        <p style={{
          fontSize: 11,
          color: "var(--text-muted)",
          letterSpacing: "0.05em",
        }}>
          {reassurance}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
