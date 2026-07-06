/**
 * App.jsx — Root component of the AI Product Recommendation app.
 *
 * State management:
 * - `recommendedIds` — Set of product IDs returned by AI (or local fallback).
 * - `isLoading` — Tracks API call in-flight state.
 * - `error` — Stores any error message from a failed API call.
 * - `hasSearched` — Whether the user has performed a recommendation query yet.
 *
 * Layout:
 * 1. Header with branding
 * 2. RecommendationInput (search bar + trigger)
 * 3. "Recommended for You" section (shown after search, highlighted cards)
 * 4. "All Products" grid
 */

import { useState } from "react";
import { products } from "./data/products";
import { getAIRecommendations } from "./api/groq";
import RecommendationInput from "./components/RecommendationInput";
import ProductCard from "./components/ProductCard";
import ProductGrid from "./components/ProductGrid";

// Check if an API key is present at app start (used to show Basic/AI mode badge)
const HAS_API_KEY = Boolean(import.meta.env.VITE_GROQ_API_KEY);

export default function App() {
  const [recommendedIds, setRecommendedIds] = useState(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [lastQuery, setLastQuery] = useState("");

  /**
   * Handles the recommendation request:
   * 1. Sets loading state
   * 2. Calls Groq API (or local fallback if no key)
   * 3. Updates recommendedIds state with returned IDs
   * 4. Handles errors gracefully
   */
  const handleRecommend = async (query) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setLastQuery(query);

    try {
      // getAIRecommendations will auto-fallback to local filter if no API key
      const ids = await getAIRecommendations(query, products);
      setRecommendedIds(new Set(ids));
    } catch (err) {
      console.error("Recommendation error:", err);
      setError(err.message || "An unexpected error occurred. Please try again.");
      setRecommendedIds(new Set());
    } finally {
      setIsLoading(false);
    }
  };

  // Separate recommended products from the rest
  const recommendedProducts = products.filter((p) => recommendedIds.has(p.id));
  const otherProducts = products.filter((p) => !recommendedIds.has(p.id));

  return (
    <div className="min-h-screen bg-[#0a0a14] text-white">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ─── Header ─────────────────────────────────────────────── */}
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium px-4 py-2 rounded-full mb-5">
            <span className="animate-pulse">●</span>
            Powered by Groq · Llama 3.3 70B
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Find Your Perfect{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Tech
            </span>
          </h1>
          <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto">
            Describe what you need in plain English — our AI will match you with the best products.
          </p>
        </header>

        {/* ─── Recommendation Input ────────────────────────────────── */}
        <div className="mb-12">
          <RecommendationInput
            onRecommend={handleRecommend}
            isLoading={isLoading}
            error={error}
            isBasicMode={!HAS_API_KEY}
          />
        </div>

        {/* ─── Loading Skeleton ─────────────────────────────────────── */}
        {isLoading && (
          <section className="mb-14">
            <div className="flex items-center gap-4 mb-7">
              <div className="h-px flex-1 bg-gradient-to-r from-violet-500/60 to-transparent" />
              <div className="h-5 w-52 bg-white/10 rounded-full animate-pulse" />
              <div className="h-px flex-1 bg-gradient-to-l from-violet-500/60 to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </section>
        )}

        {/* ─── Recommended Section ─────────────────────────────────── */}
        {hasSearched && !isLoading && (
          <section className="mb-14">
            {recommendedProducts.length > 0 ? (
              <>
                {/* Section header */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-violet-500/60 to-transparent" />
                  <h2 className="text-lg font-bold text-white flex items-center gap-2 whitespace-nowrap">
                    ✨ Recommended for You
                  </h2>
                  <div className="h-px flex-1 bg-gradient-to-l from-violet-500/60 to-transparent" />
                </div>

                {/* Query echo + count */}
                <p className="text-center text-gray-400 text-sm mb-8">
                  <span className="text-violet-400 font-medium">{recommendedProducts.length}</span>{" "}
                  match{recommendedProducts.length !== 1 ? "es" : ""} for{" "}
                  <span className="text-gray-200 italic">"{lastQuery}"</span>
                </p>

                {/* Glowing wrapper around the recommended grid */}
                <div className="relative rounded-3xl p-6 bg-gradient-to-br from-violet-950/60 to-indigo-950/60 border border-violet-500/30 shadow-[0_0_60px_rgba(139,92,246,0.15)]">
                  {/* Subtle corner sparkles */}
                  <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
                  <div className="absolute -bottom-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />

                  <div
                    className={`grid gap-6 ${
                      recommendedProducts.length === 1
                        ? "grid-cols-1 max-w-sm mx-auto"
                        : recommendedProducts.length === 2
                        ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
                        : recommendedProducts.length === 3
                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    }`}
                  >
                    {recommendedProducts.map((product, i) => (
                      <div
                        key={product.id}
                        className="animate-fade-in"
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        <ProductCard product={product} highlighted />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* No matches state */
              <div className="text-center py-14 bg-white/5 border border-white/10 rounded-2xl">
                <div className="text-5xl mb-4">🤔</div>
                <p className="text-gray-200 font-semibold text-lg">No strong matches found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Try rephrasing your query or browse all products below.
                </p>
              </div>
            )}
          </section>
        )}

        {/* ─── All Products Divider ─────────────────────────────────── */}
        {hasSearched && !isLoading && recommendedProducts.length > 0 && (
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-gray-500 text-sm px-2">All Products</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
        )}

        {/* ─── All Products Grid ───────────────────────────────────── */}
        <ProductGrid
          products={
            hasSearched && !isLoading && recommendedProducts.length > 0
              ? otherProducts
              : products
          }
          highlightedIds={recommendedIds}
          title={!hasSearched || (!isLoading && recommendedProducts.length === 0) ? "🛍️ All Products" : undefined}
        />

        {/* ─── Footer ──────────────────────────────────────────────── */}
        <footer className="mt-16 pt-8 border-t border-white/10 text-center text-gray-600 text-xs">
          <p>Built with React + Vite + Tailwind · AI by Groq &amp; Llama 3.3 70B</p>
          <p className="mt-1">
            Get a free API key at{" "}
            <a
              href="https://console.groq.com"
              target="_blank"
              rel="noreferrer"
              className="text-violet-500 hover:text-violet-400 underline"
            >
              console.groq.com
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

// Skeleton loading card
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 animate-pulse">
      <div className="h-52 bg-white/10" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-white/10 rounded-full" />
        <div className="h-4 w-3/4 bg-white/10 rounded-full" />
        <div className="h-3 w-full bg-white/10 rounded-full" />
        <div className="h-3 w-5/6 bg-white/10 rounded-full" />
        <div className="h-10 w-full bg-white/10 rounded-xl mt-2" />
      </div>
    </div>
  );
}
