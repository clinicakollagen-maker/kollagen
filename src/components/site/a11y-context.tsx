import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  applyA11ySettings,
  defaultA11ySettings,
  readA11ySettings,
  writeA11ySettings,
  type A11yFont,
  type A11ySettings,
  type A11ySpacing,
  type A11yTheme,
} from "@/lib/a11y";

type A11yContextValue = A11ySettings & {
  /** Photos render unless the mode is on and images were switched off. */
  imagesVisible: boolean;
  toggle: () => void;
  setFont: (font: A11yFont) => void;
  setTheme: (theme: A11yTheme) => void;
  setImages: (visible: boolean) => void;
  setSpacing: (spacing: A11ySpacing) => void;
};

const A11yContext = createContext<A11yContextValue | null>(null);

export function A11yProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<A11ySettings>(defaultA11ySettings);
  const current = useRef(settings);

  // The head script already applied the saved settings before paint. Read the
  // same values into state after mount so hydration stays identical.
  useEffect(() => {
    const stored = readA11ySettings();
    current.current = stored;
    setSettings(stored);
    applyA11ySettings(stored);
  }, []);

  const update = useCallback((patch: Partial<A11ySettings>) => {
    const next = { ...current.current, ...patch };
    current.current = next;
    setSettings(next);
    applyA11ySettings(next);
    writeA11ySettings(next);
  }, []);

  const value = useMemo<A11yContextValue>(
    () => ({
      ...settings,
      imagesVisible: !settings.active || settings.images,
      toggle: () => update({ active: !current.current.active }),
      setFont: (font) => update({ font }),
      setTheme: (theme) => update({ theme }),
      setImages: (images) => update({ images }),
      setSpacing: (spacing) => update({ spacing }),
    }),
    [settings, update],
  );

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y() {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error("useA11y must be used inside A11yProvider");
  return ctx;
}
