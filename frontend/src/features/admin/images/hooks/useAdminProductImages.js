import { useEffect, useRef, useState } from "react";

import {
  deleteProductImage,
  getAdminProductImages,
  setMainProductImage,
  uploadProductImage,
} from "../../../../services/productImageService.js";

export function useAdminProductImages({
  productId,
  token,
  onSaved,
  onAuthError,
}) {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [altText, setAltText] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pendingAction, setPendingAction] = useState(null);
  const mutationInFlightRef = useRef(false);

  const loadImages = async () => {
    try {
      const response = await getAdminProductImages(productId, token);
      setImages(response.data);
      setError("");
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
      throw requestError;
    }
  };

  const beginMutation = (action) => {
    if (mutationInFlightRef.current) return false;
    mutationInFlightRef.current = true;
    setPendingAction(action);
    return true;
  };

  const endMutation = () => {
    mutationInFlightRef.current = false;
    setPendingAction(null);
  };

  useEffect(() => {
    let ignore = false;

    const loadInitialImages = async () => {
      try {
        const response = await getAdminProductImages(productId, token);
        if (!ignore) {
          setImages(response.data);
          setError("");
        }
      } catch (requestError) {
        if (!ignore) {
          onAuthError?.(requestError);
          setError(requestError.message);
        }
      }
    };

    loadInitialImages();
    return () => {
      ignore = true;
    };
  }, [onAuthError, productId, token]);

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setError("Seleccioná una imagen");
      return;
    }

    let mutationSucceeded = false;
    if (!beginMutation("upload")) return;

    try {
      setMessage("");
      setError("");
      await uploadProductImage(productId, { file, altText }, token);
      mutationSucceeded = true;
      setFile(null);
      setAltText("");
      await loadImages();
      setMessage("Imagen subida correctamente");
      onSaved?.();
    } catch (requestError) {
      onAuthError?.(requestError);
      if (mutationSucceeded) {
        setMessage("La operación se realizó, pero no se pudo actualizar la vista");
        setError("");
      } else {
        setError(requestError.message);
      }
    } finally {
      endMutation();
    }
  };

  const handleSetMain = async (imageId) => {
    if (!beginMutation("set-main")) return;
    let mutationSucceeded = false;

    try {
      setMessage("");
      setError("");
      await setMainProductImage(productId, imageId, token);
      mutationSucceeded = true;
      await loadImages();
      setMessage("Imagen principal actualizada");
      onSaved?.();
    } catch (requestError) {
      onAuthError?.(requestError);
      if (mutationSucceeded) {
        setMessage("La operación se realizó, pero no se pudo actualizar la vista");
        setError("");
      } else {
        setError(requestError.message);
      }
    } finally {
      endMutation();
    }
  };

  const handleDelete = async (imageId) => {
    if (!beginMutation("delete")) return;
    let mutationSucceeded = false;

    try {
      setMessage("");
      setError("");
      await deleteProductImage(productId, imageId, token);
      mutationSucceeded = true;
      await loadImages();
      setMessage("Imagen eliminada correctamente");
      onSaved?.();
    } catch (requestError) {
      onAuthError?.(requestError);
      if (mutationSucceeded) {
        setMessage("La operación se realizó, pero no se pudo actualizar la vista");
        setError("");
      } else {
        setError(requestError.message);
      }
    } finally {
      endMutation();
    }
  };

  return {
    images,
    file,
    setFile,
    altText,
    setAltText,
    message,
    error,
    pendingAction,
    handleUpload,
    handleSetMain,
    handleDelete,
  };
}
