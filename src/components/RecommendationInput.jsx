/**
 * RecommendationInput.jsx
 * Text input + "Get Recommendations" button that drives the AI query.
 * Shows loading state during API call and displays errors inline.
 */

import { useState } from "react";

const EXAMPLE_QUERIES = [
  "I want a phone under $500",
  "Lightweight laptop for travel under $1200",
  "Best noise-cancelling headphones under $400",
  "Fitness tracker under $200",
  "Gaming laptop under $1600",
];

export default function RecommendationInput({ onRecommend, isLoading, error, isBasicMode }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onRecommend(query.trim());
  };

  const handleExampleClick = (example) => {
    setQuery(example);
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3 mb-5">
        <div>
          <h2 className="text-white text-xl font-semibold">🤖 AI Product Finder</h2>
          <p className="text-gray-400 text-sm mt-1">
            Describe what you're looking for in plain English
          </p>
        </div>
        {/* Basic mode badge */}
        {isBasicMode && (
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse inline-block" />
            Basic Mode (no API key)
          </div>
        )}
        {!isBasicMode && (
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            AI Mode (Groq Llama 3.3)
          </div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          id="recommendation-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='e.g. "I want a phone under $500 with great camera"'
          disabled={isLoading}
          className="
            flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-3
            text-white placeholder-gray-500 text-sm
            focus:outline-none focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20
            disabled:opacity-50 transition-all duration-200
          "
        />
        <button
          id="get-recommendations-btn"
          type="submit"
          disabled={isLoading || !query.trim()}
          className="
            flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
            bg-violet-600 hover:bg-violet-500 text-white
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200 shadow-lg shadow-violet-500/20
            hover:shadow-violet-500/40 active:scale-[0.98]
            whitespace-nowrap
          "
        >
          {isLoading ? (
            <>
              <Spinner />
              Finding...
            </>
          ) : (
            <>✨ Get Recommendations</>
          )}
        </button>
      </form>

      {/* USD currency hint */}
      <p className="mt-3 text-xs text-gray-500 flex items-center gap-1.5">
        <span className="text-green-500/80">$</span>
        All prices are in <strong className="text-gray-400 font-medium">USD ($)</strong>. You can type any currency — we'll do our best to match your budget.
      </p>

      {/* Example queries */}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="text-gray-500 text-xs pt-1">Try:</span>
        {EXAMPLE_QUERIES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => handleExampleClick(ex)}
            disabled={isLoading}
            className="
              text-xs text-gray-400 hover:text-violet-300 hover:bg-violet-500/10
              border border-white/10 hover:border-violet-500/30
              px-3 py-1.5 rounded-full transition-all duration-200
              disabled:opacity-40
            "
          >
            {ex}
          </button>
        ))}
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-4 flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-4 text-sm">
          <span className="text-lg leading-none">⚠️</span>
          <div>
            <p className="font-medium">Something went wrong</p>
            <p className="text-red-400/80 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Basic mode explanation */}
      {isBasicMode && (
        <p className="mt-4 text-gray-500 text-xs leading-relaxed">
          💡 <strong className="text-gray-400">Basic Mode:</strong> Using local keyword + price
          filtering. Add your free{" "}
          <a
            href="https://console.groq.com"
            target="_blank"
            rel="noreferrer"
            className="text-violet-400 underline hover:text-violet-300"
          >
            Groq API key
          </a>{" "}
          to enable full AI-powered recommendations.
        </p>
      )}
    </div>
  );
}

// Inline spinner component
function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
