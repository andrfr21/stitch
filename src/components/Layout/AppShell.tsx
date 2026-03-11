import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSessionStore } from "../../store/useSessionStore";
import { HeroHeadline } from "../Storefront/HeroHeadline";
import { ProductGrid } from "../Storefront/ProductGrid";
import { ProductModal } from "../Storefront/ProductCard";
import { ChatContainer } from "../Chat/ChatContainer";
import { ChatInput } from "../Chat/ChatInput";

export function AppShell() {
  const hasStarted = useSessionStore(s => s.hasStarted);
  const productsToShow = useSessionStore(s => s.productsToShow);
  const loadProducts = useSessionStore(s => s.loadProducts);
  const selectedProduct = useSessionStore(s => s.selectedProduct);

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      background: "var(--bg)",
      overflow: "hidden",
    }}>
      {/* Top bar — appears after first message */}
      <AnimatePresence>
        {hasStarted && (
          <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 24px",
              borderBottom: "1px solid var(--border)",
              flexShrink: 0,
            }}
          >
            <span style={{
              fontFamily: "Playfair Display, serif",
              fontSize: 18,
              fontWeight: 400,
              color: "var(--text-primary)",
              letterSpacing: "0.04em",
            }}>
              ◆ STITCH
            </span>
            <span style={{
              display: "flex", alignItems: "center", gap: 6,
              fontSize: 11,
              color: "var(--accent-green)",
              background: "rgba(123,200,123,0.08)",
              border: "1px solid rgba(123,200,123,0.2)",
              borderRadius: 20,
              padding: "4px 10px",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-green)", display: "inline-block" }} />
              AI Active
            </span>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Scrollable content area */}
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {/* Products section */}
        {hasStarted && productsToShow > 0 && (
          <div style={{ flexShrink: 0 }}>
            <HeroHeadline />
            <ProductGrid />
          </div>
        )}

        {/* Chat */}
        <ChatContainer />
      </div>

      {/* Sticky input */}
      <ChatInput />

      {/* Product modal */}
      <AnimatePresence>
        {selectedProduct && <ProductModal />}
      </AnimatePresence>
    </div>
  );
}
