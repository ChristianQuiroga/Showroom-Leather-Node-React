import { useCallback, useState } from "react";

const createInitialManagerState = () => ({
  search: "",
  status: "",
  categoryId: "",
  page: 1,
});

export function useAdminProductManagement() {
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [managerState, setManagerState] = useState(createInitialManagerState);

  const resetManagerState = useCallback(() => {
    setManagerState(createInitialManagerState());
  }, []);

  const resetViews = useCallback(() => {
    setShowProductForm(false);
    setEditingProduct(null);
  }, []);

  const showSection = useCallback((section) => {
    setShowProductForm(section === "new");
    setEditingProduct(null);
  }, []);

  const editProduct = useCallback((product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  }, []);

  const closeForm = useCallback(() => {
    setShowProductForm(false);
    setEditingProduct(null);
  }, []);

  return {
    showProductForm,
    editingProduct,
    managerState,
    setManagerState,
    resetManagerState,
    resetViews,
    showSection,
    editProduct,
    closeForm,
  };
}
