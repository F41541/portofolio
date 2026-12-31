"use client";

import React from "react";
import { Search, FilterX } from "lucide-react";
import { Input } from "@/components/ui/Input";

export interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchPlaceholder?: string;
  categoryLabel?: string;
  defaultCategory?: string;
  className?: string;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  searchPlaceholder = "Cari proyek atau teknologi",
  categoryLabel = "Kategori",
  defaultCategory = "Semua",
  className = "",
}) => {
  return (
    <div className={`rounded-2xl border border-border-subtle bg-surface-card p-5 sm:p-6 space-y-4 ${className}`}>
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <Input
          type="text"
          placeholder={searchPlaceholder}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-11 bg-surface-ground border-border-subtle text-sm"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Hapus kata kunci pencarian"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-muted hover:text-text-primary px-2 py-1 rounded-md bg-surface-elevated border border-border-subtle transition-colors duration-150 active:scale-95"
          >
            Hapus
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-subtle">
        <span className="text-xs text-text-muted mr-1">{categoryLabel}</span>

        {categories.map((tab) => {
          const isSelected = selectedCategory === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onCategoryChange(tab)}
              className={`text-xs min-h-[36px] px-3 py-1.5 rounded-lg transition-colors duration-150 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald active:scale-[0.98] ${
                isSelected
                  ? "bg-surface-elevated text-text-primary border border-border-subtle font-semibold"
                  : "bg-transparent text-text-secondary hover:text-text-primary border border-transparent hover:border-border-subtle"
              }`}
            >
              {tab}
            </button>
          );
        })}

        {selectedCategory !== defaultCategory && (
          <button
            type="button"
            onClick={() => onCategoryChange(defaultCategory)}
            className="ml-auto text-xs text-text-secondary hover:text-text-primary flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald rounded px-1 transition-colors duration-150"
          >
            <FilterX className="w-3 h-3" />
            Reset kategori
          </button>
        )}
      </div>
    </div>
  );
};
