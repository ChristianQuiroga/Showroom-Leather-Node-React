import { useRef, useState } from "react";

import { createProduct, updateProduct } from "../../../../services/productService.js";
import {
  createProductFormState,
  getNativeProductFieldError,
  validateProductForm,
} from "../validation/productForm.js";

const FORM_ERROR = "Corregí los campos indicados antes de guardar el producto.";

export function useProductForm({
  token,
  categories,
  product,
  onSaved,
  onAuthError,
}) {
  const productId = product?.id;
  const [form, setForm] = useState(() => createProductFormState(product));
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [originalForm, setOriginalForm] = useState(() =>
    product ? createProductFormState(product) : null,
  );
  const submitting = useRef(false);

  const hasChanges = Boolean(
    productId && originalForm && JSON.stringify(form) !== JSON.stringify(originalForm),
  );

  const isFieldChanged = (fieldName) =>
    Boolean(productId && originalForm && form[fieldName] !== originalForm[fieldName]);

  const handleInvalid = (event) => {
    const field = event.target;
    const fieldMessage = getNativeProductFieldError(field);

    field.setCustomValidity(fieldMessage);
    setFieldErrors((previous) => ({ ...previous, [field.name]: fieldMessage }));
    setError(FORM_ERROR);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    event.target.setCustomValidity("");
    setError("");
    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFieldErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;

    setMessage("");
    setError("");
    setSaved(false);

    const validationErrors = validateProductForm(form, categories);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setError(FORM_ERROR);
      return;
    }

    setFieldErrors({});
    submitting.current = true;
    setLoading(true);

    try {
      const payload = {
        ...form,
        categoryId: Number(form.categoryId),
        price: Number(form.price),
        stock: Number(form.stock),
      };
      const response = productId
        ? await updateProduct(productId, payload, token)
        : await createProduct(payload, token);

      setMessage(
        response.message || (productId
          ? "Producto actualizado correctamente"
          : "Producto creado correctamente"),
      );
      if (productId) setOriginalForm({ ...form });
      setSaved(true);
      onSaved?.();

      if (!productId) setForm(createProductFormState(null));
    } catch (requestError) {
      onAuthError?.(requestError);
      setError(requestError.message);
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  return {
    form,
    message,
    error,
    fieldErrors,
    loading,
    saved,
    hasChanges,
    isFieldChanged,
    handleInvalid,
    handleChange,
    handleSubmit,
    continueEditing: () => setSaved(false),
  };
}
