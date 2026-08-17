"use client";

import { useMemo, useState, useEffect } from "react";
import { products, brands, categories } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal, X, Search } from "lucide-react";

export default function ShopPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sort, setSort] = useState("Newest");
  const [cols, setCols] = useState(4);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(id);
  }, [searchTerm]);

  // Reset to first page when filters or search change
  useEffect(() => {
    setPage(1);
  }, [selectedCategory, selectedBrands, sort, debouncedSearch]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      const term = debouncedSearch.trim().toLowerCase();
      if (term) {
        const matches = [p.name, p.brand, p.category].some((f) => f.toLowerCase().includes(term));
        if (!matches) return false;
      }
      return true;
    });
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Best Seller") list = [...list].sort((a, b) => (b.tag === "Best Seller" ? 1 : 0) - (a.tag === "Best Seller" ? 1 : 0));
    if (sort === "Rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, selectedBrands, sort, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  function toggleBrand(b: string) {
    setSelectedBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  }

  const gridCols: Record<number, string> = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
    5: "sm:grid-cols-2 lg:grid-cols-5",
  };

  const FiltersPanel = (
    <div className="space-y-8">
      <div>
        <p className="font-display text-lg mb-3">Category</p>
        <div className="space-y-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`block text-sm ${!selectedCategory ? "text-ink font-medium" : "text-ink/50"}`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedCategory(c.name)}
              className={`block text-sm ${selectedCategory === c.name ? "text-ink font-medium" : "text-ink/50"}`}
            >
              {c.name} ({c.count})
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="font-display text-lg mb-3">Brand</p>
        <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
          {brands.map((b) => (
            <label key={b} className="flex items-center gap-2 text-sm text-ink/70">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() => toggleBrand(b)}
                className="accent-ink"
              />
              {b}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="font-display text-lg mb-3">Availability</p>
        {["In Stock", "Low Stock", "Sold Out"].map((s) => (
          <label key={s} className="flex items-center gap-2 text-sm text-ink/70 mb-2">
            <input type="checkbox" className="accent-ink" /> {s}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl sm:text-4xl mb-2">Shop All Products</h1>
        <p className="text-[#6B7280] text-sm">{filtered.length} products found</p>
      </div>

      <div className="grid md:grid-cols-[240px_1fr] gap-6 sm:gap-8">
        <aside className="hidden md:block">{FiltersPanel}</aside>

        <div>
          <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
            <button
              onClick={() => setFiltersOpen(true)}
              className="md:hidden flex items-center gap-2 text-sm px-4 py-2 border border-black/10 rounded-full"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative w-full md:w-72">
                <label htmlFor="shop-search" className="sr-only">Search products</label>
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                <input
                  id="shop-search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products, brand or category"
                  className="w-full rounded-full border border-[#E5E7EB] bg-white py-3 pl-11 pr-10 text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:border-[#111111] focus:outline-none"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-ink/60"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3 ml-auto">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-sm border border-black/10 rounded-full px-4 py-2 bg-paper"
              >
                {["Newest", "Best Seller", "Price: Low to High", "Price: High to Low", "Rating"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <div className="hidden lg:flex gap-1">
                {[2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setCols(n)}
                    className={`w-8 h-8 rounded-full text-xs grid place-items-center ${
                      cols === n ? "bg-ink text-paper" : "bg-haze"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={`grid grid-cols-2 ${gridCols[cols]} auto-rows-fr gap-5`}>
            {paginated.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => setPage((s) => Math.max(1, s - 1))}
              disabled={page === 1}
              aria-label="Previous page"
              className="w-10 h-10 rounded-full text-sm bg-haze disabled:opacity-30"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const n = i + 1;
              return (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  aria-current={n === page ? "page" : undefined}
                  className={`w-9 h-9 rounded-full text-sm ${n === page ? "bg-ink text-paper" : "bg-haze"}`}
                >
                  {n}
                </button>
              );
            })}

            <button
              onClick={() => setPage((s) => Math.min(totalPages, s + 1))}
              disabled={page === totalPages}
              aria-label="Next page"
              className="w-10 h-10 rounded-full text-sm bg-haze disabled:opacity-30"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[80] bg-ink/40 md:hidden" onClick={() => setFiltersOpen(false)}>
          <div className="absolute left-0 top-0 h-full w-80 bg-paper p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button className="mb-6" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
              <X size={20} />
            </button>
            {FiltersPanel}
          </div>
        </div>
      )}
    </div>
  );
}
