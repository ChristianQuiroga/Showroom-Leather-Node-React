import { useCallback, useEffect, useRef } from "react";

export const isAdminHash = () => window.location.hash === "#admin";

export const clearLocationHash = () => {
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}`,
  );
};

export function useHashNavigation(onHashChange) {
  const onHashChangeRef = useRef(onHashChange);

  useEffect(() => {
    onHashChangeRef.current = onHashChange;
  }, [onHashChange]);

  useEffect(() => {
    const handleHashChange = () => {
      onHashChangeRef.current(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const returnToCollection = useCallback(() => {
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#coleccion`,
    );
    document.getElementById("coleccion")?.scrollIntoView({
      behavior: "instant",
    });
  }, []);

  return { returnToCollection };
}
