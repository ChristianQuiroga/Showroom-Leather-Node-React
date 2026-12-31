import { useEffect, useState } from "react";

import {
  activateProduct,
  deactivateProduct,
  getAdminProducts,
} from "../../../../services/productService.js";

export function useAdminProductList({
  token,
  managerState,
  onManagerStateChange,
  onAuthError,
}) {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionProductId, setActionProductId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [refreshProducts, setRefreshProducts] = useState(0);
  const { search, status, categoryId, page } = managerState;

  useEffect(() => {
    let ignore = false;

    const loadProducts = async () => {
      try {
        const response = await getAdminProducts(
          { search, status, categoryId, page },
          token,
        );

        if (ignore) return;

        const lastValidPage = Math.max(response.pagination.totalPages, 1);
        if (page > lastValidPage) {
          onManagerStateChange((current) => ({
            ...current,
            page: lastValidPage,
          }));
          return;
        }

        setProducts(response.data);
        setPagination(response.pagination);
        setError("");
      } catch (requestError) {
        if (!ignore) {
          onAuthError?.(requestError);
          setError(requestError.message);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadProducts();
    return () => {
      ignore = true;
    };
  }, [
    categoryId,
    onAuthError,
    onManagerStateChange,
    page,
    refreshProducts,
    search,
    status,
    token,
  ]);

  const handleStateChange = async (product, shouldActivate) => {
    if (actionProductId !== null) return;

    try {
      setActionProductId(product.id);
      setMessage("");
      setError("");

      const response = shouldActivate
        ? await activateProduct(product.id, token)
        : await deactivateProduct(product.id, token);

      setMessage(response.message);
      setRefreshProducts((current) => current + 1);
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
    } finally {
      setActionProductId(null);
    }
  };

  return {
    products,
    pagination,
    loading,
    actionProductId,
    message,
    error,
    handleStateChange,
  };
}
