"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface PilotSelectionValue {
  selected: readonly string[];
  toggle: (slug: string) => void;
  isSelected: (slug: string) => boolean;
  clear: () => void;
}

const PilotSelectionContext = createContext<PilotSelectionValue | null>(null);

export function PilotSelectionProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<readonly string[]>([]);

  const toggle = useCallback((slug: string) => {
    setSelected((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
  }, []);

  const isSelected = useCallback((slug: string) => selected.includes(slug), [selected]);
  const clear = useCallback(() => setSelected([]), []);

  const value = useMemo(() => ({ selected, toggle, isSelected, clear }), [selected, toggle, isSelected, clear]);

  return <PilotSelectionContext.Provider value={value}>{children}</PilotSelectionContext.Provider>;
}

export function usePilotSelection(): PilotSelectionValue {
  const context = useContext(PilotSelectionContext);
  if (!context) {
    throw new Error("usePilotSelection must be used inside PilotSelectionProvider");
  }
  return context;
}
