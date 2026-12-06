import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("terra-vermelha-theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      document.documentElement.classList.toggle("dark", prefersDark);
      setIsDark(prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;

    document.documentElement.classList.toggle("dark", nextIsDark);

    localStorage.setItem(
      "terra-vermelha-theme",
      nextIsDark ? "dark" : "light"
    );

    setIsDark(nextIsDark);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
      title={isDark ? "Modo claro" : "Modo escuro"}
      className="
        group
        flex
        h-8
        w-8
        items-center
        justify-center
        rounded-full
        border
        border-border
        bg-background/80
        text-muted-foreground
        shadow-sm
        backdrop-blur
        transition-all
        duration-200
        hover:border-primary/5
        hover:bg-primary/5
        hover:text-primary
      "
    >
      {isDark ? (
        <Sun
          className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
          aria-hidden
        />
      ) : (
        <Moon
          className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12"
          aria-hidden
        />
      )}
    </button>
  );
};