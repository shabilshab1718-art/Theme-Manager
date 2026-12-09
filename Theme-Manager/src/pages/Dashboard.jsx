
import {
  Palette,
  UserRound,
  Settings,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import ProfileCard from "../components/ProfileCard";

export default function Dashboard() {
  const { preferences, isDark } = useTheme();

  const stats = [
    { title: "Profile", value: "Active", icon: UserRound },
    { title: "Theme", value: preferences.theme, icon: Palette },
    { title: "Settings", value: "Updated", icon: Settings },
  ];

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
          OVERVIEW
        </p>

        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-sm opacity-50">
          Welcome back, {preferences.name}. Here's your overview.
        </p>
      </div>

      <div
        className="rounded-3xl p-8 text-white shadow-lg"
        style={{ backgroundColor: "var(--accent-color)" }}
      >
        <div className="flex items-center gap-3">
          <Sparkles size={25} />
          <span className="text-sm font-semibold">PreferenceHub</span>
        </div>

        <h2 className="mt-5 text-3xl font-bold">
          Personalize your experience
        </h2>

        <p className="mt-2 max-w-lg text-sm text-white/80">
          Change your theme, customize accent colors and manage your
          profile from one place.
        </p>

        <Link
          to="/theme"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900 transition hover:scale-105"
        >
          Customize Theme <ArrowRight size={17} />
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.title} className={cardClass}>
              <div className="flex items-center justify-between">
                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--accent-color) 14%, transparent)",
                    color: "var(--accent-color)",
                  }}
                >
                  <Icon size={23} />
                </div>

                <span className="text-xs opacity-40">Overview</span>
              </div>

              <p className="mt-5 text-sm opacity-50">{stat.title}</p>
              <h3 className="mt-1 text-2xl font-bold capitalize">
                {stat.value}
              </h3>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ProfileCard />

        <div className={cardClass}>
          <h3 className="text-lg font-bold">Quick Settings</h3>

          <p className="mt-2 text-sm opacity-50">
            Quickly access your preferences.
          </p>

          <div className="mt-6 space-y-3">
            <Link
              to="/theme"
              className="flex items-center justify-between rounded-xl p-4 transition"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--accent-color) 10%, transparent)",
              }}
            >
              <span className="flex items-center gap-3">
                <Palette style={{ color: "var(--accent-color)" }} />
                <span className="text-sm font-semibold">Theme Management</span>
              </span>

              <ArrowRight size={18} />
            </Link>

            <Link
              to="/settings"
              className="flex items-center justify-between rounded-xl bg-gray-100 p-4 text-gray-900 transition hover:opacity-80 dark:bg-gray-800 dark:text-white"
            >
              <span className="flex items-center gap-3">
                <Settings size={19} />
                <span className="text-sm font-semibold">Settings</span>
              </span>

              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
