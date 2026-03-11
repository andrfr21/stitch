import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useSessionStore } from "../../store/useSessionStore";
import { ProductSidebar } from "../Storefront/ProductSidebar";
import { ProductModal } from "../Storefront/ProductCard";
import { ChatContainer } from "../Chat/ChatContainer";
import { ChatInput } from "../Chat/ChatInput";

export function AppShell() {
  const loadProducts = useSessionStore(s => s.loadProducts);
  const selectedProduct = useSessionStore(s => s.selectedProduct);
  const hasStarted = useSessionStore(s => s.hasStarted);
  const productsToShow = useSessionStore(s => s.productsToShow);

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Left: Chat */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        minWidth: 0,
      }}>
        <ChatContainer />
        <ChatInput />
      </div>

      {/* Right: Products sidebar — slides in after first message */}
      <AnimatePresence>
        {hasStarted && productsToShow > 0 && (
          <ProductSidebar />
        )}
      </AnimatePresence>

      {/* Product modal */}
      <AnimatePresence>
        {selectedProduct && <ProductModal />}
      </AnimatePresence>
    </div>
  );
}
