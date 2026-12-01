import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";

const ThemeContext = createContext();
const validTheme = (value) => value === "light" || value === "dark";
const systemTheme = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
const preferredTheme = () => {
  try {
    const stored = localStorage.getItem("rushx-theme");
    if (validTheme(stored)) return stored;
  } catch {
    /* Private browsing can disable storage. */
  }
  return systemTheme();
};
// Storybook controls this same provider; the app uses its persisted default.
export const ThemeProvider = ({
  children,
  theme: controlledTheme,
  onThemeChange,
  initialTheme,
}) => {
  // Optional deterministic first render for pre-rendered public HTML.
  // Normal application callers omit initialTheme and retain existing behaviour.
  const [preference, setPreference] = useState(() =>
    validTheme(initialTheme) ? initialTheme : preferredTheme(),
  );
  const [preferenceReady, setPreferenceReady] = useState(!validTheme(initialTheme));
  const theme = validTheme(controlledTheme) ? controlledTheme : preference;
  const setTheme = (value) => {
    if (!validTheme(value)) return;
    setPreference(value);
    onThemeChange?.(value);
  };
  const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
  useBrowserLayoutEffect(() => {
    if (!preferenceReady) {
      setPreference(preferredTheme());
      setPreferenceReady(true);
      return;
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("rushx-theme", theme);
    } catch {
      /* Theme still works without persistence. */
    }
  }, [theme, preferenceReady]);
  useEffect(() => {
    const sync = (event) => {
      if (event.key === "rushx-theme")
        setPreference(
          validTheme(event.newValue) ? event.newValue : systemTheme(),
        );
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggle: () => setTheme(theme === "dark" ? "light" : "dark"),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
export const useTheme = () => useContext(ThemeContext);
