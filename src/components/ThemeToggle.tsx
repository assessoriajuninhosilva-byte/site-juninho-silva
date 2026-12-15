"use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle, mounted } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={mounted && theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
      title={mounted && theme === "dark" ? "Modo claro" : "Modo escuro"}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-toggle-text">
        {mounted && theme === "dark" ? "Claro" : "Escuro"}
      </span>
    </button>
  );
}
