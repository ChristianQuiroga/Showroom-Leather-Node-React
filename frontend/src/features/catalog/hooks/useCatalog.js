import { useCallback, useEffect, useRef, useState } from "react";

import { getCategories } from "../../../services/categoryService.js";
import { getProducts } from "../../../services/productService.js";

export function useCatalog() {
  const isMountedRef = useRef(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refreshCatalog = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  const refreshCategories = useCallback(async () => {
    try {
      const response = await getCategories();
      if (isMountedRef.current) setCategories(response.data);
    } catch (requestError) {
      console.error(requestError);
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      try {
        const response = await getProducts({ search, status, categoryId, page });
        if (ignore) return;

        const lastValidPage = Math.max(response.pagination.totalPages, 1);
        if (page > lastValidPage) {
          setPage(lastValidPage);
          return;
        }

        setProducts(response.data);
        setPagination(response.pagination);
        setError("");
      } catch (requestError) {
        if (!ignore) setError(requestError.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadProducts();
    return () => {
      ignore = true;
    };
  }, [search, status, categoryId, page, refreshKey]);

  useEffect(() => {
    let ignore = false;

    getCategories()
      .then((response) => {
        if (!ignore) setCategories(response.data);
      })
      .catch((requestError) => {
        if (!ignore) console.error(requestError);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleSearchChange = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleStatusChange = useCallback((value) => {
    setStatus(value);
    setPage(1);
  }, []);

  const handleCategoryChange = useCallback((value) => {
    setCategoryId(value);
    setPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setSearch("");
    setStatus("");
    setCategoryId("");
    setPage(1);
  }, []);

  return {
    products,
    loading,
    error,
    search,
    status,
    categories,
    categoryId,
    page,
    pagination,
    hasActiveFilters: Boolean(search || status || categoryId),
    handleSearchChange,
    handleStatusChange,
    handleCategoryChange,
    clearFilters,
    setPage,
    refreshCatalog,
    refreshCategories,
  };
}
