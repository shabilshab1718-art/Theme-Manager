
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm transition hover:opacity-80 dark:border-gray-700"
    >
      {isDark ? <Moon size={17} /> : <Sun size={17} />}

      <span className="hidden sm:inline">
        {isDark ? "Dark" : "Light"}
      </span>
    </button>
  );
}
