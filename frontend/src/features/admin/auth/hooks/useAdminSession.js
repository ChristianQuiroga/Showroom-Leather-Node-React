import { useCallback, useEffect, useState } from "react";

import {
  getCurrentUser,
  getTokenExpiration,
  login,
} from "../../../../services/authService.js";

const hasStoredToken = () => Boolean(localStorage.getItem("token"));

export function useAdminSession({
  resetProductManagerState,
  resetAdminViews,
  clearHash,
  isAdminRoute,
}) {
  const [showLogin, setShowLogin] = useState(
    () => isAdminRoute() && !hasStoredToken(),
  );
  const [token, setToken] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(hasStoredToken);

  const clearSession = useCallback(() => {
    localStorage.removeItem("token");
    resetProductManagerState();
    resetAdminViews();
    setToken(null);
    setSessionLoading(false);
    setShowLogin(isAdminRoute());
  }, [isAdminRoute, resetAdminViews, resetProductManagerState]);

  const handleAdminError = useCallback(
    (requestError) => {
      if (requestError.status === 401 || requestError.status === 403) {
        clearSession();
      }
    },
    [clearSession],
  );

  const handleLogin = async ({ email, password }) => {
    const response = await login({ email, password });

    if (response.user?.role !== "admin") {
      throw new Error("La cuenta no tiene permisos de administrador");
    }

    localStorage.setItem("token", response.token);
    resetProductManagerState();
    setToken(response.token);
    setShowLogin(false);
    clearHash();
  };

  const handleLogout = () => {
    clearHash();
    clearSession();
  };

  const dismissLogin = () => {
    setShowLogin(false);
    clearHash();
  };

  const handleHashChange = useCallback(
    (hash) => {
      if (hash === "#admin" && !token && !sessionLoading) {
        setShowLogin(true);
      }
    },
    [sessionLoading, token],
  );

  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (!storedToken) return undefined;

    let ignore = false;

    const validateStoredSession = async () => {
      try {
        const response = await getCurrentUser(storedToken);
        const user = response.user;

        if (!user?.is_active || user.role !== "admin") {
          if (!ignore) clearSession();
          return;
        }

        if (!ignore) setToken(storedToken);
      } catch (validationError) {
        if (
          !ignore &&
          (validationError.status === 401 || validationError.status === 403)
        ) {
          clearSession();
        }
      } finally {
        if (!ignore) setSessionLoading(false);
      }
    };

    validateStoredSession();

    return () => {
      ignore = true;
    };
  }, [clearSession]);

  useEffect(() => {
    if (!token) return undefined;

    const expiration = getTokenExpiration(token);

    if (!expiration) return undefined;

    const remainingTime = expiration - Date.now();
    const timeoutId = globalThis.setTimeout(
      clearSession,
      Math.max(remainingTime, 0),
    );

    return () => globalThis.clearTimeout(timeoutId);
  }, [clearSession, token]);

  return {
    token,
    sessionLoading,
    showLogin,
    handleLogin,
    handleLogout,
    handleAdminError,
    handleHashChange,
    dismissLogin,
  };
}
