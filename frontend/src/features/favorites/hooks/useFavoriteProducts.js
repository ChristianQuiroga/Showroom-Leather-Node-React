import { useEffect, useState } from "react";

import { getProductById } from "../../../services/productService.js";

export function useFavoriteProducts(favoriteIds) {
  const [products, setProducts] = useState([]);
  const [loadedIds, setLoadedIds] = useState("");
  const [error, setError] = useState("");
  const ids = favoriteIds.join(",");
  const loading = Boolean(favoriteIds.length && ids !== loadedIds);

  useEffect(() => {
    if (!favoriteIds.length) return undefined;

    let cancelled = false;
    Promise.allSettled(favoriteIds.map((id) => getProductById(id))).then((results) => {
      if (cancelled) return;
      setProducts(results
        .filter((result) => result.status === "fulfilled")
        .map((result) => result.value.data));
      setError(results.some((result) => result.status === "rejected")
        ? "Algunas prendas ya no están disponibles para comparar."
        : "");
      setLoadedIds(ids);
    });

    return () => {
      cancelled = true;
    };
  }, [favoriteIds, ids]);

  return { products, loading, error };
}
