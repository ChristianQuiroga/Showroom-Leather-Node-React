import { useCallback, useEffect, useRef, useState } from "react";

import { CatalogPage, useCatalog } from "./features/catalog/index.js";
import { FavoritesPage, useFavorites } from "./features/favorites/index.js";
import { ProductDetail } from "./features/products/index.js";
import AdminLayout from "./app/layouts/AdminLayout.jsx";
import PublicLayout from "./app/layouts/PublicLayout.jsx";
import {
  clearLocationHash,
  isAdminHash,
  useHashNavigation,
} from "./app/navigation/useHashNavigation.js";
import { useAdminSession } from "./features/admin/index.js";

import Login from "./pages/Login.jsx";
import ProductForm from "./pages/ProductForm.jsx";
import ProductManager from "./pages/ProductManager.jsx";
import CategoryManager from "./pages/CategoryManager.jsx";
import ProductImageManager from "./pages/ProductImageManager.jsx";

import { getContact } from "./services/contactService.js";

import "./App.css";

const createInitialProductManagerState = () => ({
  search: "",
  status: "",
  categoryId: "",
  page: 1,
});

function App() {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [detailFromFavorites, setDetailFromFavorites] = useState(false);
  const [contactUrl, setContactUrl] = useState("");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [productManagerState, setProductManagerState] = useState(
    createInitialProductManagerState,
  );
  const [imageProductId, setImageProductId] = useState(null);
  const returnToCollectionRef = useRef(false);
  const catalog = useCatalog();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const resetProductManagerState = useCallback(() => {
    setProductManagerState(createInitialProductManagerState());
  }, []);

  const resetAdminViews = useCallback(() => {
    setShowProductForm(false);
    setEditingProduct(null);
    setShowCategoryManager(false);
    setImageProductId(null);
  }, []);

  const adminSession = useAdminSession({
    resetProductManagerState,
    resetAdminViews,
    clearHash: clearLocationHash,
    isAdminRoute: isAdminHash,
  });
  const {
    token,
    sessionLoading,
    showLogin,
    handleLogin,
    handleLogout,
    handleAdminError,
    handleHashChange,
    dismissLogin,
  } = adminSession;
  const { returnToCollection } = useHashNavigation(handleHashChange);

  useEffect(() => {
    let ignore = false;
    getContact().then((response) => {
      if (!ignore) setContactUrl(response.whatsappUrl || "");
    }).catch(() => {});
    return () => { ignore = true; };
  }, []);

  useEffect(() => {
    if (
      !returnToCollectionRef.current || catalog.loading || sessionLoading ||
      selectedProductId || showFavorites || token || showLogin || showProductForm ||
      showCategoryManager || imageProductId
    ) return;

    returnToCollectionRef.current = false;
    returnToCollection();
  }, [
    catalog.loading, sessionLoading, selectedProductId, showFavorites, token, showLogin, showProductForm,
    showCategoryManager, imageProductId, returnToCollection,
  ]);

  const showAdminSection = (section) => {
    if (showCategoryManager) catalog.refreshCategories();
    setShowProductForm(section === "new");
    setEditingProduct(null);
    setShowCategoryManager(section === "categories");
    setImageProductId(null);
  };

  if (sessionLoading) {
    return (
      <main className="app">
        <p>Validando sesión...</p>
      </main>
    );
  }

  if (catalog.loading) {
    return (
      <main className="app">
        <p>Cargando productos...</p>
      </main>
    );
  }

  if (selectedProductId) {
    return (
      <ProductDetail
        productId={selectedProductId}
        isFavorite={favoriteIds.includes(String(selectedProductId))}
        onToggleFavorite={toggleFavorite}
        backLabel={detailFromFavorites ? "Volver a favoritos" : "Volver a la colección"}
        onBack={() => {
          if (!detailFromFavorites) returnToCollectionRef.current = true;
          setSelectedProductId(null);
        }}
      />
    );
  }

  if (showFavorites) {
    return (
      <FavoritesPage
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
        onSelect={(id) => { setDetailFromFavorites(true); setSelectedProductId(id); }}
        onBack={() => { returnToCollectionRef.current = true; setShowFavorites(false); }}
      />
    );
  }

  if (showLogin) {
    return <Login onLogin={handleLogin} onBack={dismissLogin} />;
  }

  if (showProductForm) {
    return (
      <AdminLayout
        section={editingProduct ? "products" : "new"}
        onNavigate={showAdminSection}
        onLogout={handleLogout}
      >
        <ProductForm
          token={token}
          onAuthError={handleAdminError}
          categories={catalog.categories.filter((category) => category.is_active)}
          product={editingProduct}
          onSaved={catalog.refreshCatalog}
          onBack={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
        />
      </AdminLayout>
    );
  }

  if (showCategoryManager) {
    return (
      <AdminLayout
        section="categories"
        onNavigate={showAdminSection}
        onLogout={handleLogout}
      >
        <CategoryManager
          token={token}
          onAuthError={handleAdminError}
          onBack={async () => {
            await catalog.refreshCategories();
            setShowCategoryManager(false);
          }}
        />
      </AdminLayout>
    );
  }

  if (imageProductId) {
    return (
      <AdminLayout
        section="products"
        onNavigate={showAdminSection}
        onLogout={handleLogout}
      >
        <ProductImageManager
          productId={imageProductId}
          token={token}
          onAuthError={handleAdminError}
          onSaved={catalog.refreshCatalog}
          onBack={() => setImageProductId(null)}
        />
      </AdminLayout>
    );
  }

  if (token) {
    return (
      <AdminLayout
        section="products"
        onNavigate={showAdminSection}
        onLogout={handleLogout}
      >
        <ProductManager
          token={token}
          onAuthError={handleAdminError}
          categories={catalog.categories}
          managerState={productManagerState}
          onManagerStateChange={setProductManagerState}
          onEdit={(product) => { setEditingProduct(product); setShowProductForm(true); }}
          onManageImages={(productId) => setImageProductId(productId)}
        />
      </AdminLayout>
    );
  }

  return (
    <PublicLayout
      favoriteCount={favoriteIds.length}
      onOpenFavorites={() => setShowFavorites(true)}
      contactUrl={contactUrl}
    >
      <CatalogPage
        products={catalog.products}
        error={catalog.error}
        search={catalog.search}
        status={catalog.status}
        categories={catalog.categories}
        categoryId={catalog.categoryId}
        pagination={catalog.pagination}
        hasActiveFilters={catalog.hasActiveFilters}
        onSearchChange={catalog.handleSearchChange}
        onStatusChange={catalog.handleStatusChange}
        onCategoryChange={catalog.handleCategoryChange}
        onClearFilters={catalog.clearFilters}
        onPageChange={catalog.setPage}
        onSelectProduct={(id) => { setDetailFromFavorites(false); setSelectedProductId(id); }}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    </PublicLayout>
  );
}

export default App;
