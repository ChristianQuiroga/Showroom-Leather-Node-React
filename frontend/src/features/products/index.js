export { default as ProductCard } from "./components/ProductCard.jsx";
export { default as ProductDetail } from "./components/ProductDetail.jsx";
export {
  getProducts,
  getAdminProducts,
  getProductById,
  createProduct,
  updateProduct,
  deactivateProduct,
  activateProduct,
} from "./services/productService.js";
export {
  getProductImages,
  getAdminProductImages,
  uploadProductImage,
  setMainProductImage,
  deleteProductImage,
} from "./services/productImageService.js";
