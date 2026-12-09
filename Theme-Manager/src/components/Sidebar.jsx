
import {
  LayoutDashboard,
  UserRound,
  Palette,
  Settings,
  Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Profile", path: "/profile", icon: UserRound },
  { name: "Theme Management", path: "/theme", icon: Palette },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const { isDark } = useTheme();

  return (
    <aside
      className={`fixed left-0 top-0 z-20 flex h-screen w-64 flex-col border-r p-5 transition-colors ${
        isDark
          ? "border-gray-800 bg-[#171717] text-white"
          : "border-gray-200 bg-white text-gray-900"
      }`}
    >
      <div className="mb-10 flex items-center gap-3 px-2">
        <div
          className="rounded-xl p-3 text-white"
          style={{ backgroundColor: "var(--accent-color)" }}
        >
          <Sparkles size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold">PreferenceHub</h1>
          <p className="text-xs opacity-50">User Dashboard</p>
        </div>
      </div>

      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest opacity-40">
        Main Menu
      </p>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "text-white shadow-md"
                    : "opacity-65 hover:opacity-100"
                }`
              }
              style={({ isActive }) =>
                isActive
                  ? { backgroundColor: "var(--accent-color)" }
                  : {}
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl bg-[var(--accent-color)]/10 p-4">
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--accent-color)" }}
        >
          Customize your space
        </p>
        <p className="mt-1 text-xs opacity-60">
          Make your dashboard feel like yours.
        </p>
      </div>
    </aside>
  );
}
