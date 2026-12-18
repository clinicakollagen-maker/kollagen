/** Accessibility mode («Версия для слабовидящих») — ГОСТ Р 52872-2019. */

export type A11yFont = "normal" | "medium" | "large";
export type A11yTheme = "default" | "bw" | "inverse" | "yellow";
export type A11ySpacing = "normal" | "wide";

export type A11ySettings = {
  /** The mode itself: the control panel and the overrides are on. */
  active: boolean;
  font: A11yFont;
  theme: A11yTheme;
  /** false hides photos and shows their alt text instead. */
  images: boolean;
  spacing: A11ySpacing;
};

export const A11Y_STORAGE_KEY = "collagen-a11y";

export const defaultA11ySettings: A11ySettings = {
  active: false,
  font: "normal",
  theme: "default",
  images: true,
  spacing: "normal",
};

const fonts: A11yFont[] = ["normal", "medium", "large"];
const themes: A11yTheme[] = ["default", "bw", "inverse", "yellow"];
const spacings: A11ySpacing[] = ["normal", "wide"];

export function readA11ySettings(): A11ySettings {
  if (typeof window === "undefined") return defaultA11ySettings;
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return defaultA11ySettings;
    const saved = JSON.parse(raw) as Partial<A11ySettings>;
    return {
      active: saved.active === true,
      font: fonts.includes(saved.font as A11yFont) ? (saved.font as A11yFont) : "normal",
      theme: themes.includes(saved.theme as A11yTheme) ? (saved.theme as A11yTheme) : "default",
      images: saved.images !== false,
      spacing: spacings.includes(saved.spacing as A11ySpacing)
        ? (saved.spacing as A11ySpacing)
        : "normal",
    };
  } catch {
    return defaultA11ySettings;
  }
}

export function writeA11ySettings(settings: A11ySettings) {
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Private mode or a full quota: the mode still works for this page view.
  }
}

/** Mirrors the settings onto <html>; the CSS overrides hang off these attributes. */
export function applyA11ySettings(settings: A11ySettings) {
  const root = document.documentElement;
  const on = settings.active;
  root.setAttribute("data-a11y", on ? "on" : "off");
  root.setAttribute("data-a11y-font", on ? settings.font : "normal");
  root.setAttribute("data-a11y-theme", on ? settings.theme : "default");
  root.setAttribute("data-a11y-images", on && !settings.images ? "off" : "on");
  root.setAttribute("data-a11y-spacing", on ? settings.spacing : "normal");
}

/**
 * Runs in <head> before the first paint so a returning visitor never sees a
 * flash of the default theme on the way to their saved one.
 */
export const A11Y_INIT_SCRIPT = `(function(){try{var s=JSON.parse(window.localStorage.getItem("${A11Y_STORAGE_KEY}")||"{}");var on=s.active===true;var r=document.documentElement;r.dataset.a11y=on?"on":"off";r.dataset.a11yFont=on&&["normal","medium","large"].indexOf(s.font)>-1?s.font:"normal";r.dataset.a11yTheme=on&&["default","bw","inverse","yellow"].indexOf(s.theme)>-1?s.theme:"default";r.dataset.a11yImages=on&&s.images===false?"off":"on";r.dataset.a11ySpacing=on&&s.spacing==="wide"?"wide":"normal";}catch(e){}})();`;
