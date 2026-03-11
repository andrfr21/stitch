import { motion } from "framer-motion";
import { ShoppingBag, Star, X } from "lucide-react";
import { type ShopifyProduct } from "../../lib/shopify";
import { useSessionStore } from "../../store/useSessionStore";

interface Props {
  product: ShopifyProduct;
  index: number;
}

export function ProductCard({ product, index }: Props) {
  const setSelected = useSessionStore(s => s.setSelectedProduct);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      onClick={() => setSelected(product)}
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden",
        cursor: "pointer",
        transition: "border-color 0.2s, box-shadow 0.2s",
      }}
      onHoverStart={e => {
        (e.target as HTMLElement).closest("[data-card]") && null;
      }}
      className="group"
    >
      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.5 }}
        />
        {/* Gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)",
          pointerEvents: "none",
        }} />
        {/* Badge */}
        {product.badge && (
          <div style={{
            position: "absolute", top: 10, left: 10,
            background: "rgba(8,8,8,0.7)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "var(--text-primary)",
            fontSize: 10,
            padding: "3px 8px",
            borderRadius: 20,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}>
            {product.badge}
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "12px 14px 14px" }}>
        <p style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
          {product.brand}
        </p>
        <p style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", marginBottom: 6, lineHeight: 1.3 }}>
          {product.name}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <Star size={11} color="#e8c97a" fill="#e8c97a" />
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
            4.8 · {product.delivery}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
            €{product.price}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: 12, color: "var(--text-muted)", textDecoration: "line-through" }}>
              €{product.originalPrice}
            </span>
          )}
        </div>
        <button
          onClick={e => { e.stopPropagation(); }}
          style={{
            width: "100%",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "var(--text-secondary)",
            borderRadius: 8,
            padding: "8px",
            fontSize: 12,
            cursor: "pointer",
            transition: "all 0.2s",
            fontFamily: "DM Sans, sans-serif",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}
          onMouseEnter={e => {
            const btn = e.currentTarget;
            btn.style.background = "var(--text-primary)";
            btn.style.color = "#080808";
            btn.style.borderColor = "var(--text-primary)";
          }}
          onMouseLeave={e => {
            const btn = e.currentTarget;
            btn.style.background = "transparent";
            btn.style.color = "var(--text-secondary)";
            btn.style.borderColor = "rgba(255,255,255,0.15)";
          }}
        >
          <ShoppingBag size={12} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}

// Full-screen product modal
export function ProductModal() {
  const selected = useSessionStore(s => s.selectedProduct);
  const setSelected = useSessionStore(s => s.setSelectedProduct);
  const sendMessage = useSessionStore(s => s.sendMessage);

  if (!selected) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelected(null)}
      style={{
        position: "fixed", inset: 0, zIndex: 100,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border-bright)",
          borderRadius: 16,
          overflow: "hidden",
          maxWidth: 700,
          width: "100%",
          display: "flex",
          gap: 0,
          maxHeight: "90vh",
        }}
      >
        {/* Image */}
        <div style={{ flex: "0 0 45%", position: "relative" }}>
          <img
            src={selected.image}
            alt={selected.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          {selected.badge && (
            <div style={{
              position: "absolute", top: 14, left: 14,
              background: "rgba(8,8,8,0.8)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "var(--text-primary)",
              fontSize: 10, padding: "4px 10px", borderRadius: 20,
              letterSpacing: "0.08em", textTransform: "uppercase",
            }}>
              {selected.badge}
            </div>
          )}
        </div>

        {/* Details */}
        <div style={{ flex: 1, padding: 28, overflowY: "auto", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>{selected.brand}</p>
              <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.2 }}>{selected.name}</h2>
            </div>
            <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 4 }}>
              <X size={18} />
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 24, fontWeight: 600, color: "var(--text-primary)" }}>€{selected.price}</span>
            {selected.originalPrice && (
              <span style={{ fontSize: 15, color: "var(--text-muted)", textDecoration: "line-through" }}>€{selected.originalPrice}</span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Star size={13} color="#e8c97a" fill="#e8c97a" />
            <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>4.8 (312 reviews)</span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {selected.tags.slice(0, 5).map(tag => (
              <span key={tag} style={{
                fontSize: 11, color: "var(--text-muted)",
                border: "1px solid var(--border)", borderRadius: 12, padding: "3px 10px",
                textTransform: "capitalize",
              }}>{tag}</span>
            ))}
          </div>

          <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.6 }}>
            Delivery in {selected.delivery} · Free returns within 30 days
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: "auto" }}>
            <button style={{
              background: "var(--text-primary)", color: "#080808",
              border: "none", borderRadius: 10, padding: "12px",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
              fontFamily: "DM Sans, sans-serif",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              <ShoppingBag size={14} /> Add to Cart
            </button>
            <button
              onClick={() => {
                setSelected(null);
                sendMessage(`Tell me more about the ${selected.name}`);
              }}
              style={{
                background: "transparent", color: "var(--text-secondary)",
                border: "1px solid var(--border)", borderRadius: 10, padding: "10px",
                fontSize: 12, cursor: "pointer", fontFamily: "DM Sans, sans-serif",
              }}
            >
              Ask about this item
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
