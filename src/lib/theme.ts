/**
 * Light/dark theme. Default: follow the system. The toggle stores an explicit choice
 * in localStorage and sets <html data-theme>. Colors come from light-dark() in globals.css.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/** Browser chrome color (meta theme-color) per theme. Matches --paper. */
export const themeColors: Record<Theme, string> = {
  light: "#fdfdfc",
  dark: "#161513",
};

/**
 * Runs in <head> before first paint, so a saved choice never flashes the other theme.
 * Kept tiny and dependency-free; it is inlined into every page.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
