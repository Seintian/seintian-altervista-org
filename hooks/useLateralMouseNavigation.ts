"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

const SESSION_KEY = "portfolio_internal_nav_depth";

function hasSameOriginReferrer(): boolean {
  if (typeof document === "undefined" || !document.referrer) return false;
  try {
    return new URL(document.referrer).origin === window.location.origin;
  } catch {
    return false;
  }
}

// Intercepts mouse side buttons (XButton1 back / XButton2 forward) and falls
// back to "/#projects" when a project page is opened with no internal history.
export function useLateralMouseNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const pathnameRef = useRef(pathname);
  const routerRef = useRef(router);
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    pathnameRef.current = pathname;
    routerRef.current = router;
  }, [pathname, router]);

  // Track session internal navigation depth
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (prevPathnameRef.current === null) {
        prevPathnameRef.current = pathname;
        const depth = parseInt(sessionStorage.getItem(SESSION_KEY) || "0", 10);
        if (depth === 0) {
          sessionStorage.setItem(SESSION_KEY, "1");
        }
      } else if (prevPathnameRef.current !== pathname) {
        prevPathnameRef.current = pathname;
        const depth = parseInt(sessionStorage.getItem(SESSION_KEY) || "1", 10);
        sessionStorage.setItem(SESSION_KEY, String(depth + 1));
      }
    } catch {
      // Safe fallback if sessionStorage is inaccessible
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let lastPopstateTime = 0;
    let lastNavTime = 0;

    const onPopState = () => {
      lastPopstateTime = Date.now();
      try {
        const currentDepth = parseInt(sessionStorage.getItem(SESSION_KEY) || "1", 10);
        if (currentDepth > 1) {
          sessionStorage.setItem(SESSION_KEY, String(currentDepth - 1));
        }
      } catch {
        // Safe fallback
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      // 3 = Mouse Back (XButton1), 4 = Mouse Forward (XButton2)
      if (e.button === 3 || e.button === 4) {
        e.preventDefault();
      }
    };

    const handleAuxClick = (e: MouseEvent) => {
      if (e.button === 3 || e.button === 4) {
        e.preventDefault();
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (e.button !== 3 && e.button !== 4) return;

      e.preventDefault();

      const now = Date.now();

      // Debounce rapid clicks within 350ms
      if (now - lastNavTime < 350) return;

      // If native popstate fired immediately prior (< 300ms), avoid duplicate back
      if (now - lastPopstateTime < 300) return;

      lastNavTime = now;

      if (e.button === 3) {
        // Lateral Back Button
        let hasInternalHistory = false;
        try {
          const depth = parseInt(sessionStorage.getItem(SESSION_KEY) || "0", 10);
          hasInternalHistory = depth > 1;
        } catch {
          hasInternalHistory = window.history.length > 1 && hasSameOriginReferrer();
        }

        const sameOriginReferrer = hasSameOriginReferrer();

        const currentPath = pathnameRef.current || window.location.pathname;
        const isSubpage = currentPath !== "/" && currentPath !== "";

        if (hasInternalHistory || (window.history.length > 1 && sameOriginReferrer)) {
          routerRef.current.back();
        } else if (isSubpage) {
          // If on a project page with no in-session history, return to portfolio projects
          routerRef.current.push("/#projects");
        } else if (window.history.length > 1) {
          routerRef.current.back();
        }
      } else if (e.button === 4) {
        // Lateral Forward Button
        routerRef.current.forward();
      }
    };

    window.addEventListener("popstate", onPopState, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("auxclick", handleAuxClick);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("auxclick", handleAuxClick);
    };
  }, []);
}
