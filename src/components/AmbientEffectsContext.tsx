"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio-ambient-effects";

type AmbientEffectsContextValue = {
  ambientEnabled: boolean;
  toggleAmbient: () => void;
  setAmbientEnabled: (value: boolean) => void;
};

const AmbientEffectsContext = createContext<AmbientEffectsContextValue | null>(null);

export function AmbientEffectsProvider({ children }: { children: React.ReactNode }) {
  // Hydration-safe default (OFF by default); synced with localStorage after mount.
  const [ambientEnabled, setAmbientEnabledState] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "true") {
        setAmbientEnabledState(true);
      }
    } catch {
      // Ignore storage access errors (e.g., restricted privacy modes).
    }
  }, []);

  const setAmbientEnabled = useCallback((value: boolean) => {
    setAmbientEnabledState(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  const toggleAmbient = useCallback(() => {
    setAmbientEnabledState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write errors.
      }
      return next;
    });
  }, []);

  const value = useMemo<AmbientEffectsContextValue>(
    () => ({
      ambientEnabled,
      toggleAmbient,
      setAmbientEnabled,
    }),
    [ambientEnabled, toggleAmbient, setAmbientEnabled],
  );

  return (
    <AmbientEffectsContext.Provider value={value}>{children}</AmbientEffectsContext.Provider>
  );
}

export function useAmbientEffects(): AmbientEffectsContextValue {
  const ctx = useContext(AmbientEffectsContext);
  if (!ctx) {
    throw new Error("useAmbientEffects must be used within an AmbientEffectsProvider");
  }
  return ctx;
}
