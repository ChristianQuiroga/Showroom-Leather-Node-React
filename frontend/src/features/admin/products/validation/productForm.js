export const createProductFormState = (product) => ({
  name: product?.name || "",
  description: product?.description || "",
  categoryId: product?.category_id || "",
  material: product?.material || "",
  color: product?.color || "",
  size: product?.size || "",
  price: product?.price || "",
  stock: product?.stock ?? "",
  status: product?.status || "available",
  isFeatured: product?.is_featured || false,
  isPublished: product?.is_published ?? true,
});

export function validateProductForm(form, categories) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Ingresá el nombre del producto.";
  }

  const category = categories.find(
    (item) => String(item.id) === String(form.categoryId),
  );
  if (!category || category.is_active === false) {
    errors.categoryId = "Seleccioná una categoría activa.";
  }
  if (!form.material.trim()) {
    errors.material = "Ingresá el material del producto.";
  }
  if (!form.color.trim()) {
    errors.color = "Ingresá el color del producto.";
  }
  if (!form.size.trim()) {
    errors.size = "Ingresá el talle del producto.";
  }
  if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
    errors.price = "El precio debe ser mayor que cero.";
  }
  if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
    errors.stock = "El stock debe ser un número entero mayor o igual a cero.";
  }

  return errors;
}

export function getNativeProductFieldError(field) {
  const emptyMessages = {
    name: "Ingresá el nombre del producto.",
    categoryId: "Seleccioná una categoría activa.",
    material: "Ingresá el material del producto.",
    color: "Ingresá el color del producto.",
    size: "Ingresá el talle del producto.",
    price: "Ingresá un precio mayor que cero.",
    stock: "Ingresá un stock entero mayor o igual a cero.",
  };

  if (field.validity.rangeUnderflow && field.name === "price") {
    return "El precio debe ser mayor que cero.";
  }
  if (field.validity.stepMismatch && field.name === "stock") {
    return "El stock debe ser un número entero.";
  }

  return emptyMessages[field.name] || "Revisá este campo.";
}
