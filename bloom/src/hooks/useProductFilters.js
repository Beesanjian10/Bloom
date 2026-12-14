import { useState, useMemo } from "react";

export function useProductFilters(products) {
  const [selectedCategory, setSelectedCategory] = useState("All Stems");
  const [selectedPrices, setSelectedPrices] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedOccasions, setSelectedOccasions] = useState([]);
  const [sortBy, setSortBy] = useState("Featured");

  const togglePrice = (range) => {
    setSelectedPrices((prev) =>
      prev.includes(range) ? prev.filter((item) => item !== range) : [...prev, range]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((item) => item !== color) : [...prev, color]
    );
  };

  const toggleOccasion = (occasion) => {
    setSelectedOccasions((prev) =>
      prev.includes(occasion)
        ? prev.filter((item) => item !== occasion)
        : [...prev, occasion]
    );
  };

  const resetFilters = () => {
    setSelectedCategory("All Stems");
    setSelectedPrices([]);
    setSelectedColors([]);
    setSelectedOccasions([]);
    setSortBy("Featured");
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // 1. Category Filter
        if (
          selectedCategory !== "All Stems" &&
          product.filterCategory !== selectedCategory
        ) {
          return false;
        }

        // 2. Price Range Filter (OR logic across checked boxes)
        if (selectedPrices.length > 0) {
          const matchesPrice = selectedPrices.some((range) => {
            if (range === "under-50") return product.price < 50;
            if (range === "50-75") return product.price >= 50 && product.price <= 75;
            if (range === "75-100") return product.price > 75 && product.price <= 100;
            if (range === "100-plus") return product.price > 100;
            return false;
          });
          if (!matchesPrice) return false;
        }

        // 3. Color Palette Filter (OR logic across selected color buttons)
        if (selectedColors.length > 0) {
          if (!selectedColors.includes(product.color)) return false;
        }

        // 4. Occasion Filter (OR logic across checked occasions)
        if (selectedOccasions.length > 0) {
          const matchesOccasion = selectedOccasions.some((occ) =>
            product.occasions.includes(occ)
          );
          if (!matchesOccasion) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "Price: Low to High") return a.price - b.price;
        if (sortBy === "Price: High to Low") return b.price - a.price;
        if (sortBy === "Newest Arrivals") return b.id - a.id;
        return a.id - b.id; // Featured
      });
  }, [
    products,
    selectedCategory,
    selectedPrices,
    selectedColors,
    selectedOccasions,
    sortBy,
  ]);

  return {
    selectedCategory,
    setSelectedCategory,
    selectedPrices,
    togglePrice,
    selectedColors,
    toggleColor,
    selectedOccasions,
    toggleOccasion,
    sortBy,
    setSortBy,
    resetFilters,
    filteredProducts,
  };
}