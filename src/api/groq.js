/**
 * groq.js — API helper for AI-powered product recommendations via Groq.
 *
 * Flow:
 * 1. Build a structured prompt containing the user's preference and the product catalog.
 * 2. Send a chat completion request to Groq's OpenAI-compatible endpoint.
 * 3. Parse the model's response, stripping any markdown code fences, and return product IDs.
 * 4. If no API key is present, fall back to a local keyword + price filter.
 */

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

/**
 * Calls the Groq API to get AI-powered product recommendations.
 * @param {string} userQuery - The natural language preference from the user.
 * @param {Array} products - The full product catalog to pass to the model.
 * @returns {Promise<number[]>} - Array of recommended product IDs.
 */
export async function getAIRecommendations(userQuery, products) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  // If no API key is set, fall back to the local filter
  if (!apiKey) {
    console.warn("No VITE_GROQ_API_KEY found — using local keyword fallback.");
    return getLocalRecommendations(userQuery, products);
  }

  // Build the catalog summary passed to the model (trimmed for token efficiency)
  const catalogJSON = JSON.stringify(
    products.map(({ id, name, category, price, description }) => ({
      id,
      name,
      category,
      price,
      description,
    }))
  );

  // System prompt: strict instruction to return only a JSON array of IDs
  const systemPrompt = `You are a helpful product recommendation assistant.
The user will describe what they are looking for.
You will receive a JSON array of available products.
Your task is to return ONLY a JSON array of product IDs (integers) that best match the user's request.
Rules:
- Return ONLY the raw JSON array, e.g. [1, 3, 7]
- No markdown, no code fences, no explanations, no extra text
- Return between 1 and 6 IDs, ranked best-match first
- If nothing matches well, return the 2 closest options
- IMPORTANT: All product prices are in USD ($). If the user mentions a different currency (e.g. rupees, euros, pounds), convert their budget to approximate USD before comparing against the product list. Use rough conversion rates (e.g. 1 USD ≈ 84 INR, 1 USD ≈ 0.92 EUR, 1 USD ≈ 0.79 GBP) and match the closest affordable products.`;

  const userPrompt = `User preference: "${userQuery}"

Product catalog:
${catalogJSON}

Return a JSON array of matching product IDs.`;

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.2, // Low temperature for deterministic, structured output
      max_tokens: 200,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData?.error?.message || `Groq API error: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();
  const rawContent = data.choices?.[0]?.message?.content ?? "";

  // Strip markdown code fences if the model wraps the output (e.g. ```json ... ```)
  const cleaned = rawContent
    .replace(/```(?:json)?/gi, "")
    .replace(/```/g, "")
    .trim();

  // Parse the cleaned JSON array of IDs
  const ids = JSON.parse(cleaned);

  if (!Array.isArray(ids)) {
    throw new Error("Unexpected response format from AI — expected an array of IDs.");
  }

  return ids.map(Number);
}

/**
 * Local fallback: simple keyword + price filter when no API key is present.
 * Searches product name, category, and description for matching keywords,
 * and respects price constraints like "under $500".
 *
 * @param {string} query - The user's natural language input.
 * @param {Array} products - The full product catalog.
 * @returns {number[]} - Array of matching product IDs.
 */
export function getLocalRecommendations(query, products) {
  const lower = query.toLowerCase();

  // Extract a price ceiling if mentioned (e.g. "under $500", "below 300", "less than $800")
  const priceMatch = lower.match(/(?:under|below|less than|max|budget|<)\s*\$?(\d+)/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1], 10) : Infinity;

  // Extract category keywords
  const categoryKeywords = {
    Phone: ["phone", "smartphone", "mobile", "iphone", "android", "pixel", "galaxy"],
    Laptop: ["laptop", "notebook", "computer", "ultrabook", "macbook", "gaming laptop", "travel"],
    Headphones: ["headphone", "earphone", "earbud", "airpod", "bose", "sony", "noise cancel", "audio"],
    Watch: ["watch", "smartwatch", "fitness", "tracker", "garmin", "fitbit", "wearable"],
  };

  // Score each product by keyword relevance + price fit
  const scored = products.map((product) => {
    let score = 0;

    // Category match
    const catWords = categoryKeywords[product.category] ?? [];
    if (catWords.some((kw) => lower.includes(kw))) score += 3;

    // Name/description keyword match
    const productText = `${product.name} ${product.description}`.toLowerCase();
    const queryWords = lower.split(/\s+/).filter((w) => w.length > 3);
    queryWords.forEach((word) => {
      if (productText.includes(word)) score += 1;
    });

    // Price filter — hard disqualify if over budget
    if (product.price > maxPrice) score = -1;

    return { id: product.id, score };
  });

  // Return top 4 results sorted by score descending
  return scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ id }) => id);
}
