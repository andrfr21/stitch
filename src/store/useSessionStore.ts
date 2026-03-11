import { create } from "zustand";
import { getStorefrontUpdate, type AIResponse } from "../lib/openai";
import { fetchShopifyProducts, type ShopifyProduct, MOCK_PRODUCTS } from "../lib/shopify";
import { scoreAndFilter } from "../lib/productFilter";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  quick_replies?: string[];
}

interface StorefrontState {
  hero_headline: string;
  hero_subline: string;
  cta_text: string;
  reassurance: string;
  section_label?: string;
}

interface SessionState {
  messages: Message[];
  storefront: StorefrontState;
  allProducts: ShopifyProduct[];
  visibleProducts: ShopifyProduct[];
  productsToShow: 0 | 1 | 3 | 6;
  isLoading: boolean;
  hasStarted: boolean;
  selectedProduct: ShopifyProduct | null;

  loadProducts: () => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  setSelectedProduct: (p: ShopifyProduct | null) => void;
}

const DEFAULT_STOREFRONT: StorefrontState = {
  hero_headline: "Your Style, Curated Live",
  hero_subline: "Tell me what you're looking for and watch the store build itself for you.",
  cta_text: "Explore Now",
  reassurance: "Free returns · Sustainable fashion · Secure checkout",
};

export const useSessionStore = create<SessionState>((set, get) => ({
  messages: [],
  storefront: DEFAULT_STOREFRONT,
  allProducts: MOCK_PRODUCTS,
  visibleProducts: [],
  productsToShow: 0,
  isLoading: false,
  hasStarted: false,
  selectedProduct: null,

  loadProducts: async () => {
    const products = await fetchShopifyProducts("", 24);
    set({ allProducts: products });
  },

  setSelectedProduct: (p) => set({ selectedProduct: p }),

  sendMessage: async (content: string) => {
    const id = () => Math.random().toString(36).slice(2);
    const userMsg: Message = { id: id(), role: "user", content };
    const historyForAI = [
      ...get().messages.map(m => ({ role: m.role, content: m.content })),
      { role: "user" as const, content },
    ];

    set(s => ({
      messages: [...s.messages, userMsg],
      isLoading: true,
      hasStarted: true,
    }));

    try {
      const result: AIResponse = await getStorefrontUpdate(historyForAI);

      const shopifyProducts = await fetchShopifyProducts(
        result.storefront.shopify_search_query,
        24
      );

      const pool = shopifyProducts.length ? shopifyProducts : get().allProducts;
      const filtered = scoreAndFilter(pool, result.storefront.filter_tags, result.products_to_show);

      const aiMsg: Message = {
        id: id(),
        role: "assistant",
        content: result.reply,
        quick_replies: result.quick_replies ?? [],
      };

      set({
        messages: [...get().messages, aiMsg],
        storefront: {
          hero_headline: result.storefront.hero_headline,
          hero_subline: result.storefront.hero_subline,
          cta_text: result.storefront.cta_text,
          reassurance: result.storefront.reassurance,
          section_label: result.storefront.section_label,
        },
        visibleProducts: filtered,
        productsToShow: result.products_to_show as 1 | 3 | 6,
        isLoading: false,
      });
    } catch {
      const errorMsg: Message = {
        id: id(),
        role: "assistant",
        content: "Sorry, something went wrong. Please try again.",
        quick_replies: ["Try again", "Start over"],
      };
      set(s => ({
        messages: [...s.messages, errorMsg],
        isLoading: false,
      }));
    }
  },
}));
