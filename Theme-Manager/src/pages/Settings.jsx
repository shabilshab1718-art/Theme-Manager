
import { Link } from "react-router-dom";
import { Palette, UserRound, RotateCcw, ArrowRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "../components/ThemeToggle";

export default function Settings() {
  const { isDark, resetPreferences } = useTheme();

  const cardClass = `rounded-2xl border p-6 ${
    isDark
      ? "border-gray-800 bg-[#1b1b1b]"
      : "border-gray-200 bg-white"
  }`;

  return (
    <div className="space-y-8">
      <div>
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--accent-color)" }}
        >
          PREFERENCES
        </p>

        <h1 className="mt-2 text-3xl font-bold">Settings</h1>

        <p className="mt-2 text-sm opacity-50">
          Manage your application settings.
        </p>
      </div>

      <div className={cardClass}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--accent-color) 14%, transparent)",
                color: "var(--accent-color)",
              }}
            >
              <Palette size={23} />
            </div>

            <div>
              <h3 className="font-bold">Appearance</h3>
              <p className="text-sm opacity-50">
                Switch between light and dark mode.
              </p>
            </div>
          </div>

          <ThemeToggle />
        </div>
      </div>

      <div className={cardClass}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--accent-color) 14%, transparent)",
                color: "var(--accent-color)",
              }}
            >
              <UserRound size={23} />
            </div>

            <div>
              <h3 className="font-bold">Profile Settings</h3>
              <p className="text-sm opacity-50">
                Update your profile information.
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            style={{ color: "var(--accent-color)" }}
          >
            <ArrowRight />
          </Link>
        </div>
      </div>

      <div className={cardClass}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold">Theme Customization</h3>
            <p className="mt-1 text-sm opacity-50">
              Change your application accent color.
            </p>
          </div>

          <Link
            to="/theme"
            className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            Customize <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className={cardClass}>
        <h3 className="font-bold">Reset Application</h3>

        <p className="mt-2 text-sm opacity-50">
          Restore all preferences to their default values.
        </p>

        <button
          onClick={() => {
            if (window.confirm("Reset all preferences?")) {
              resetPreferences();
            }
          }}
          className="mt-5 flex items-center gap-2 rounded-xl border border-red-500 px-5 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white"
        >
          <RotateCcw size={17} />
          Reset All Preferences
        </button>
      </div>
    </div>
  );
}
