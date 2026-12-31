import { useState } from "react";

const MAX_COMPARISON_PRODUCTS = 3;

export function useProductComparison(products) {
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleComparison = (id) => {
    setSelectedIds((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : current.length < MAX_COMPARISON_PRODUCTS
        ? [...current, id]
        : current);
  };

  const comparedProducts = selectedIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return { selectedIds, comparedProducts, toggleComparison };
}
