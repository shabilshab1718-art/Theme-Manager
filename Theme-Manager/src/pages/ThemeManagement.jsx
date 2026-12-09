
import {
  Palette,
  Sun,
  Moon,
  Monitor,
  Check,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

const themes = [
  {
    name: "Light",
    value: "light",
    description: "Clean and bright appearance",
    icon: Sun,
  },
  {
    name: "Dark",
    value: "dark",
    description: "Comfortable dark appearance",
    icon: Moon,
  },
  {
    name: "System",
    value: "system",
    description: "Follow your device settings",
    icon: Monitor,
  },
];

const colors = [
  { name: "Purple", value: "#7c3aed" },
  { name: "Blue", value: "#2563eb" },
  { name: "Pink", value: "#d18baa" },
  { name: "Green", value: "#337a4d" },
  { name: "Orange", value: "#ecbba0" },
  { name: "Red", value: "#8b5050" },
];

export default function ThemeManagement() {
  const {
    preferences,
    isDark,
    setTheme,
    setAccentColor,
    resetPreferences,
  } = useTheme();

  const cardClass = `rounded-2xl border p-6 ${
    isDark
      ? "border-gray-800 bg-[#1b1b1b]"
      : "border-gray-200 bg-white"
  }`;

  return (
    <div className="space-y-8">
      <div>
        <p
          className="mb-2 text-sm font-semibold"
          style={{ color: "var(--accent-color)" }}
        >
          PERSONALIZATION
        </p>

        <h1 className="text-3xl font-bold">Theme Management</h1>

        <p className="mt-2 text-sm opacity-50">
          Customize your dashboard appearance.
        </p>
      </div>

      {/* Theme selection */}
      <section className={cardClass}>
        <div className="mb-6 flex items-center gap-3">
          <div
            className="rounded-xl p-3"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--accent-color) 14%, transparent)",
              color: "var(--accent-color)",
            }}
          >
            <Sun size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Appearance</h2>
            <p className="text-sm opacity-50">
              Choose your preferred theme.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {themes.map((theme) => {
            const Icon = theme.icon;
            const selected = preferences.theme === theme.value;

            return (
              <button
                key={theme.value}
                onClick={() => setTheme(theme.value)}
                className="relative rounded-2xl border p-5 text-left transition hover:-translate-y-1"
                style={{
                  borderColor: selected
                    ? "var(--accent-color)"
                    : isDark
                      ? "#404040"
                      : "#e5e7eb",
                  backgroundColor: selected
                    ? "color-mix(in srgb, var(--accent-color) 9%, transparent)"
                    : "transparent",
                }}
              >
                {selected && (
                  <span
                    className="absolute right-4 top-4 rounded-full p-1 text-white"
                    style={{ backgroundColor: "var(--accent-color)" }}
                  >
                    <Check size={13} />
                  </span>
                )}

                <Icon
                  size={25}
                  style={{ color: "var(--accent-color)" }}
                />

                <h3 className="mt-4 font-bold">{theme.name}</h3>

                <p className="mt-1 text-xs opacity-50">
                  {theme.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Accent color selection */}
      <section className={cardClass}>
        <div className="mb-6 flex items-center gap-3">
          <div
            className="rounded-xl p-3"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--accent-color) 14%, transparent)",
              color: "var(--accent-color)",
            }}
          >
            <Palette size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Accent Color</h2>
            <p className="text-sm opacity-50">
              Choose a color for your entire application.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {colors.map((color) => {
            const selected =
              preferences.accentColor === color.value;

            return (
              <button
                key={color.value}
                onClick={() => setAccentColor(color.value)}
                className="flex items-center gap-3 rounded-xl border p-4 transition hover:-translate-y-1"
                style={{
                  borderColor: selected
                    ? color.value
                    : isDark
                      ? "#404040"
                      : "#e5e7eb",
                  backgroundColor: selected
                    ? "color-mix(in srgb, var(--accent-color) 10%, transparent)"
                    : "transparent",
                }}
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full"
                  style={{ backgroundColor: color.value }}
                >
                  {selected && <Check size={18} color="white" />}
                </span>

                <span className="text-sm font-semibold">
                  {color.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-6 dark:border-gray-700">
          <label className="text-sm font-semibold">
            Custom Color
          </label>

          <input
            type="color"
            value={preferences.accentColor}
            onChange={(e) => setAccentColor(e.target.value)}
            className="h-11 w-16 cursor-pointer rounded-lg border-0 bg-transparent"
          />

          <span className="text-sm opacity-60">
            {preferences.accentColor}
          </span>
        </div>
      </section>

      {/* Live preview */}
      <section className={cardClass}>
        <div className="mb-5 flex items-center gap-3">
          <Sparkles
            size={22}
            style={{ color: "var(--accent-color)" }}
          />

          <div>
            <h2 className="text-lg font-bold">Live Preview</h2>
            <p className="text-sm opacity-50">
              Preview your selected accent color.
            </p>
          </div>
        </div>

        <div
          className="rounded-2xl p-6"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--accent-color) 10%, transparent)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">
                Hello, {preferences.name}!
              </h3>

              <p className="mt-1 text-sm opacity-60">
                Your personalized dashboard preview.
              </p>
            </div>

            <button
              className="rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              Preview Button
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <span
              className="rounded-full px-4 py-2 text-sm font-semibold text-white"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              Active
            </span>

            <span
              className="rounded-full border px-4 py-2 text-sm font-semibold"
              style={{
                borderColor: "var(--accent-color)",
                color: "var(--accent-color)",
              }}
            >
              Selected Color
            </span>
          </div>
        </div>
      </section>

      {/* Reset */}
      <div className="flex justify-end">
        <button
          onClick={resetPreferences}
          className="flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          <RotateCcw size={17} />
          Reset Preferences
        </button>
      </div>
    </div>
  );
}
