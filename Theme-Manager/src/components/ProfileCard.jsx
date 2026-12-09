
import { Mail, UserRound, Edit3 } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function ProfileCard() {
  const { preferences, isDark } = useTheme();

  return (
    <div
      className={`rounded-2xl border p-6 ${
        isDark
          ? "border-gray-800 bg-[#1b1b1b]"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Profile Information</h3>

        <Link
          to="/profile"
          style={{ color: "var(--accent-color)" }}
        >
          <Edit3 size={18} />
        </Link>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold text-white"
          style={{ backgroundColor: "var(--accent-color)" }}
        >
          {preferences.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="text-lg font-bold">{preferences.name}</h3>
          <p className="text-sm opacity-50">Administrator</p>
        </div>
      </div>

      <div className="mt-6 space-y-4 text-sm">
        <p className="flex items-center gap-3">
          <UserRound size={18} style={{ color: "var(--accent-color)" }} />
          {preferences.name}
        </p>

        <p className="flex items-center gap-3">
          <Mail size={18} style={{ color: "var(--accent-color)" }} />
          {preferences.email}
        </p>
      </div>

      <p className="mt-5 text-sm leading-6 opacity-60">
        {preferences.bio}
      </p>
    </div>
  );
}
