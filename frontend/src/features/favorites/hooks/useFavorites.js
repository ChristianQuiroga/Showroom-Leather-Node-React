import { useCallback, useState } from "react";

const FAVORITES_KEY = "showroom-leather:favorites:v1";

const readFavorites = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(stored)
      ? [...new Set(stored.filter((id) => Number.isInteger(Number(id)) && Number(id) > 0).map(String))]
      : [];
  } catch {
    return [];
  }
};

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState(readFavorites);

  const toggleFavorite = useCallback((productId) => {
    const id = String(productId);
    setFavoriteIds((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // Los favoritos continúan disponibles durante la sesión actual.
      }
      return next;
    });
  }, []);

  return { favoriteIds, toggleFavorite };
}
