/**
 * ProductCard.jsx
 * Displays a single product with image, name, category badge, price, and description.
 * Accepts a `highlighted` prop to show a glowing violet border for recommended products.
 */

const CATEGORY_COLORS = {
  Phone:      "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
  Laptop:     "bg-sky-500/20 text-sky-300 border border-sky-500/30",
  Headphones: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  Watch:      "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
};

const CATEGORY_ICONS = {
  Phone:      "📱",
  Laptop:     "💻",
  Headphones: "🎧",
  Watch:      "⌚",
};

export default function ProductCard({ product, highlighted = false }) {
  const { name, category, price, description, image } = product;
  const badgeClass = CATEGORY_COLORS[category] ?? "bg-gray-500/20 text-gray-300";
  const icon = CATEGORY_ICONS[category] ?? "🛍️";

  return (
    <div
      className={`
        group relative flex flex-col rounded-2xl overflow-hidden h-full
        backdrop-blur-sm border transition-all duration-300
        hover:-translate-y-1.5
        ${
          highlighted
            ? "bg-gradient-to-b from-violet-950/80 to-[#0d0d1f] border-violet-400/60 shadow-[0_0_30px_rgba(139,92,246,0.4)] ring-1 ring-violet-400/30"
            : "bg-white/5 border-white/10 hover:border-white/20 hover:shadow-xl hover:shadow-black/40"
        }
      `}
    >
      {/* Recommended badge */}
      {highlighted && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-violet-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-violet-500/40">
          ✨ Top Pick
        </div>
      )}

      {/* Glow line at top for highlighted cards */}
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-violet-400 to-transparent" />
      )}

      {/* Product image */}
      <div className={`relative overflow-hidden ${highlighted ? "h-56" : "h-48"} bg-black/20 flex-shrink-0`}>
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Dark gradient overlay at bottom of image */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category badge */}
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${badgeClass}`}>
          {icon} {category}
        </span>

        {/* Name */}
        <h3 className={`font-bold leading-tight ${highlighted ? "text-white text-lg" : "text-white/90 text-base"}`}>
          {name}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed flex-1 line-clamp-3">{description}</p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 mt-1">
          <span className={`font-bold text-xl ${highlighted ? "text-violet-300" : "text-violet-400"}`}>
            ${price.toLocaleString()}
          </span>
          <button
            className={`
              flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
              ${
                highlighted
                  ? "bg-violet-500 hover:bg-violet-400 text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-400/40"
                  : "bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white"
              }
            `}
          >
            {highlighted ? "View Deal →" : "View Details"}
          </button>
        </div>
      </div>
    </div>
  );
}
