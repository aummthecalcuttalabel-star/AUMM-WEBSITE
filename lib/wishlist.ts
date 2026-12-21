"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// Wishlist customer ke browser me (localStorage) save hoti hai, login ki zarurat nahi.
const KEY = "aumm-wishlist";
const EVT = "aumm-wishlist-change";

function snapshot(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVT, cb);
  };
}

function parse(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function useWishlist() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const handles = useMemo(() => parse(raw), [raw]);

  const toggle = useCallback((handle: string) => {
    const cur = parse(snapshot());
    const next = cur.includes(handle)
      ? cur.filter((h) => h !== handle)
      : [...cur, handle];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* private mode: kuch nahi hoga */
    }
    window.dispatchEvent(new Event(EVT));
  }, []);

  return { handles, toggle };
}
