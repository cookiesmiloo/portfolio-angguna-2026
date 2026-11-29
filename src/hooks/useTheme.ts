import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updateFromSystem = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem("portfolio-theme")) {
        setTheme(event.matches ? "dark" : "light");
      }
    };

    preference.addEventListener("change", updateFromSystem);
    return () => preference.removeEventListener("change", updateFromSystem);
  }, []);

  return {
    theme,
    toggleTheme: () => {
      const nextTheme = theme === "light" ? "dark" : "light";
      window.localStorage.setItem("portfolio-theme", nextTheme);
      setTheme(nextTheme);
    },
  };
}
