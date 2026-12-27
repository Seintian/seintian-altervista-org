"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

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
// Tracks depth in memory so no passive browser storage is written on load.
export function useLateralMouseNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const pathnameRef = useRef(pathname);
  const routerRef = useRef(router);
  const prevPathnameRef = useRef<string | null>(null);
  const navDepthRef = useRef(1);

  useEffect(() => {
    pathnameRef.current = pathname;
    routerRef.current = router;
  }, [pathname, router]);

  useEffect(() => {
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname;
      navDepthRef.current = 1;
    } else if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      navDepthRef.current += 1;
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let lastPopstateTime = 0;
    let lastNavTime = 0;

    const onPopState = () => {
      lastPopstateTime = Date.now();
      if (navDepthRef.current > 1) {
        navDepthRef.current -= 1;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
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
      if (now - lastNavTime < 350 || now - lastPopstateTime < 300) return;
      lastNavTime = now;

      if (e.button === 3) {
        const hasInternalHistory = navDepthRef.current > 1;
        const sameOriginReferrer = hasSameOriginReferrer();
        const currentPath = pathnameRef.current || window.location.pathname;
        const isSubpage = currentPath !== "/" && currentPath !== "";

        if (hasInternalHistory || (window.history.length > 1 && sameOriginReferrer)) {
          routerRef.current.back();
        } else if (isSubpage) {
          routerRef.current.push("/#projects");
        } else if (window.history.length > 1) {
          routerRef.current.back();
        }
      } else if (e.button === 4) {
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
