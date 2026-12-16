import { useCallback, useEffect, useState } from "react";

import { getProductImages } from "../../../services/productImageService.js";
import { getProductById } from "../../../services/productService.js";

const createInitialDetailState = () => ({
  productId: null,
  product: null,
  images: [],
  selectedImageId: null,
  loading: true,
  error: "",
  galleryError: "",
});

export function useProductDetail(productId) {
  const [detail, setDetail] = useState(createInitialDetailState);

  useEffect(() => {
    let ignore = false;

    const loadDetail = async () => {
      const [productResult, imagesResult] = await Promise.allSettled([
        getProductById(productId),
        getProductImages(productId),
      ]);

      if (ignore) return;

      if (productResult.status === "rejected") {
        setDetail({
          productId,
          product: null,
          images: [],
          selectedImageId: null,
          loading: false,
          error: productResult.reason.message,
          galleryError: "",
        });
        return;
      }

      const images = imagesResult.status === "fulfilled"
        ? imagesResult.value.data
        : [];
      const initialImage = images.find((image) => image.is_main) || images[0] || null;

      setDetail({
        productId,
        product: productResult.value.data,
        images,
        selectedImageId: initialImage?.id ?? null,
        loading: false,
        error: "",
        galleryError: imagesResult.status === "rejected"
          ? imagesResult.reason.message
          : "",
      });
    };

    loadDetail();
    return () => {
      ignore = true;
    };
  }, [productId]);

  const selectImage = useCallback((imageId) => {
    setDetail((current) => ({ ...current, selectedImageId: imageId }));
  }, []);

  return {
    ...detail,
    loading: detail.loading || detail.productId !== productId,
    selectedImage: detail.images.find((image) => image.id === detail.selectedImageId) || null,
    selectImage,
  };
}
