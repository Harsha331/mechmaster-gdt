"use client";

import { useState, useMemo } from "react";
import { SymbolCard } from "@/components/content/SymbolCard";
import { symbolsData } from "@/data/gdandt/symbols";

const categories = ["all", "form", "orientation", "location", "profile", "runout"];

export default function SymbolsLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredSymbols = useMemo(() => {
    if (selectedCategory === "all") return symbolsData;
    return symbolsData.filter((s) => s.category.toLowerCase() === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          GD&T Symbol Library
        </h1>
        <p className="text-base text-default-500 max-w-2xl leading-relaxed">
          The 14 geometric characteristic symbols are the core of GD&T. Select a category below to filter, and click on any card to explore its detailed application, inspection, and virtual boundaries.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 border-b border-divider pb-4">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
                isActive
                  ? "bg-accent border-accent text-white shadow-sm"
                  : "bg-default-50 border-divider text-default-600 hover:bg-default-100 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Symbol Cards */}
      {filteredSymbols.length === 0 ? (
        <div className="py-12 text-center text-default-400">
          <p className="text-lg font-medium">No symbols found in this category.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSymbols.map((symbol) => (
            <SymbolCard
              key={symbol.id}
              name={symbol.name}
              category={symbol.category}
              symbol={symbol.symbol}
              slug={symbol.slug}
              meaning={symbol.meaning}
            />
          ))}
        </div>
      )}
    </div>
  );
}
