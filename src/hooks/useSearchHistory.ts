import { useState, useEffect, useCallback } from "react";
import { SearchHistoryItem, FilterType } from "@/types/movie";

const HISTORY_KEY = "movie-explorer-history";
const MAX_HISTORY_ITEMS = 10;

export function useSearchHistory() {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const saveHistory = useCallback((newHistory: SearchHistoryItem[]) => {
    setHistory(newHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  }, []);

  const addToHistory = useCallback(
    (query: string, type?: FilterType) => {
      const normalizedQuery = query.trim().toLowerCase();
      if (!normalizedQuery) return;

      const filtered = history.filter(
        (item) => item.query.toLowerCase() !== normalizedQuery
      );

      const newItem: SearchHistoryItem = {
        query: query.trim(),
        timestamp: Date.now(),
        type,
      };

      const newHistory = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      saveHistory(newHistory);
    },
    [history, saveHistory]
  );

  const removeFromHistory = useCallback(
    (timestamp: number) => {
      saveHistory(history.filter((item) => item.timestamp !== timestamp));
    },
    [history, saveHistory]
  );

  const clearHistory = useCallback(() => {
    saveHistory([]);
  }, [saveHistory]);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
  };
}
