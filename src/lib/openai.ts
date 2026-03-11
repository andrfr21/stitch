import OpenAI from "openai";

const client = new OpenAI({
  apiKey: import.meta.env.VITE_GROQ_KEY,
  baseURL: "https://api.groq.com/openai/v1",
  dangerouslyAllowBrowser: true,
});

const SYSTEM_PROMPT = `You are a personal shopping assistant for STITCH, a premium fashion brand.

Each user message helps you understand them better. Reply naturally and conversationally like a helpful friend — never salesy.

Respond ONLY with valid JSON:
{
  "reply": "warm helpful response, 2-3 sentences max, conversational",
  "quick_replies": ["option 1", "option 2", "option 3"],
  "signals": {
    "product_intent": "what they want",
    "price_sensitivity": "low|medium|high|unknown",
    "style_preference": "casual|formal|premium|smart-casual|evening|boho|unknown",
    "use_case": "wedding|gift|everyday|work|party|unknown",
    "urgency": "low|medium|high|unknown"
  },
  "insight": {
    "type": "pain_point|praise|suggestion",
    "tag": "short tag e.g. 'Delivery', 'Pricing', 'Product Quality'"
  },
  "storefront": {
    "hero_headline": "Editorial headline, 5-8 words, luxurious and specific",
    "hero_subline": "Supporting line, 10-15 words",
    "cta_text": "3-5 word action text",
    "reassurance": "One trust signal (delivery, returns, sustainability)",
    "shopify_search_query": "Shopify product search query e.g. 'jacket wedding'",
    "filter_tags": ["tag1", "tag2", "tag3"],
    "section_label": "Curated section title e.g. 'Wedding Picks'"
  },
  "products_to_show": 1
}

insight rules:
- Extract ONE insight per message based on what the user expressed
- "pain_point": frustration, complaint, unmet need (e.g. "nothing fits", "too expensive")
- "praise": satisfaction, compliment (e.g. "love your packaging", "great quality")
- "suggestion": feature request, improvement idea (e.g. "wish you had more sizes")
- If the message has no clear insight, omit the "insight" field entirely

quick_replies rules:
- 3 short clickable options to help the user refine (e.g. "Under €150", "Something formal", "It's a gift")
- Always contextual to the conversation — anticipate what they might want to say next
- Keep each under 5 words

products_to_show rules (STRICT):
- Message 1 (vague intent): always 1
- Message 2 (clearer signals): 3
- Message 3+ (strong profile): 6
- Never decrease, never return 2/4/5

hero_headline must feel like a luxury magazine cover line.`;

export interface AIResponse {
  reply: string;
  quick_replies: string[];
  signals: Record<string, string>;
  insight?: { type: "pain_point" | "praise" | "suggestion"; tag: string };
  storefront: {
    hero_headline: string;
    hero_subline: string;
    cta_text: string;
    reassurance: string;
    shopify_search_query: string;
    filter_tags: string[];
    section_label?: string;
  };
  products_to_show: 1 | 3 | 6;
}

export async function getStorefrontUpdate(
  messages: { role: "user" | "assistant"; content: string }[]
): Promise<AIResponse> {
  const completion = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    temperature: 0.7,
    response_format: { type: "json_object" },
  });

  const parsed = JSON.parse(completion.choices[0].message.content!);
  return {
    ...parsed,
    quick_replies: parsed.quick_replies ?? [],
  };
}
