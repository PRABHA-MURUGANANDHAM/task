/**
 * ProductGrid.jsx
 * Renders a responsive grid of ProductCard components.
 * Accepts a `highlightedIds` set to visually distinguish recommended items.
 */

import ProductCard from "./ProductCard";

export default function ProductGrid({ products, highlightedIds = new Set(), title, emptyMessage }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <div className="text-4xl mb-3">🔍</div>
        <p>{emptyMessage ?? "No products to display."}</p>
      </div>
    );
  }

  return (
    <section>
      {title && (
        <h2 className="text-xl font-semibold text-white mb-5 flex items-center gap-2">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            highlighted={highlightedIds.has(product.id)}
          />
        ))}
      </div>
    </section>
  );
}
