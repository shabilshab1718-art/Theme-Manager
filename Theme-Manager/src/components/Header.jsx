
import { Bell, Search } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { preferences, isDark } = useTheme();

  return (
    <header
      className={`sticky top-0 z-10 flex h-20 items-center justify-between border-b px-8 ${
        isDark
          ? "border-gray-800 bg-[#171717]"
          : "border-gray-200 bg-white"
      }`}
    >
      <div>
        <h2 className="text-lg font-bold">Welcome back!</h2>
        <p className="text-xs opacity-50">
          Manage your preferences in one place.
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden items-center gap-2 rounded-xl bg-gray-100 px-3 py-2 text-gray-500 sm:flex dark:bg-gray-800">
          <Search size={17} />
          <span className="text-xs">Search...</span>
        </div>

        <ThemeToggle />

        <button className="relative rounded-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800">
          <Bell size={19} />
          <span
            className="absolute right-1 top-1 h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent-color)" }}
          />
        </button>

        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full font-bold text-white"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            {preferences.name?.charAt(0).toUpperCase()}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">{preferences.name}</p>
            <p className="text-xs opacity-50">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
