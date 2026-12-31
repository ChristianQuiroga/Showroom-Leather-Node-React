import { useCallback, useEffect, useState } from "react";

import {
  activateCategory,
  createCategory,
  deactivateCategory,
  getCategories,
  updateCategory,
} from "../../../../shared/services/categoryService.js";

export function useAdminCategories({ token, onAuthError }) {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadCategories = useCallback(async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
      setError("");
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
    }
  }, [onAuthError]);

  useEffect(() => {
    let ignore = false;

    const loadInitialCategories = async () => {
      try {
        const response = await getCategories();
        if (!ignore) {
          setCategories(response.data);
          setError("");
        }
      } catch (requestError) {
        if (!ignore) {
          onAuthError?.(requestError);
          setError(requestError.message);
        }
      }
    };

    loadInitialCategories();
    return () => {
      ignore = true;
    };
  }, [onAuthError]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      if (editingId) {
        await updateCategory(editingId, { name }, token);
        setMessage("Categoría actualizada correctamente");
      } else {
        await createCategory({ name }, token);
        setMessage("Categoría creada correctamente");
      }

      setName("");
      setEditingId(null);
      await loadCategories();
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setMessage("");
    setError("");
  };

  const handleDeactivate = async (id) => {
    try {
      setMessage("");
      setError("");
      await deactivateCategory(id, token);
      setMessage("Categoría desactivada correctamente");
      await loadCategories();
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
    }
  };

  const handleActivate = async (id) => {
    try {
      setMessage("");
      setError("");
      await activateCategory(id, token);
      setMessage("Categoría activada correctamente");
      await loadCategories();
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName("");
    setMessage("");
    setError("");
  };

  return {
    categories,
    name,
    setName,
    editingId,
    message,
    error,
    loading,
    handleSubmit,
    handleEdit,
    handleDeactivate,
    handleActivate,
    handleCancelEdit,
  };
}
