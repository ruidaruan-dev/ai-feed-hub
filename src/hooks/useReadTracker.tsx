"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "ai-feed-hub-read";
const MAX_TRACKED = 500;

export function useReadTracker() {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const ids: string[] = JSON.parse(stored);
        setReadIds(new Set(ids));
      }
    } catch {
      // ignore
    }
  }, []);

  const markRead = useCallback((id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      // Trim to max size
      const arr = Array.from(next);
      const trimmed = arr.length > MAX_TRACKED ? arr.slice(arr.length - MAX_TRACKED) : arr;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      return new Set(trimmed);
    });
  }, []);

  const isRead = useCallback(
    (id: string) => readIds.has(id),
    [readIds]
  );

  return { isRead, markRead };
}
