
import { useState } from "react";
import { UserRound, Save } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Profile() {
  const { preferences, updateProfile, isDark } = useTheme();

  const [form, setForm] = useState({
    name: preferences.name,
    email: preferences.email,
    bio: preferences.bio,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
    alert("Profile updated successfully!");
  };

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--accent-color)" }}
        >
          ACCOUNT
        </p>
        <h1 className="mt-2 text-3xl font-bold">My Profile</h1>
        <p className="mt-2 text-sm opacity-50">
          Manage your personal information.
        </p>
      </div>

      <div
        className={`rounded-2xl border p-8 ${
          isDark
            ? "border-gray-800 bg-[#1b1b1b]"
            : "border-gray-200 bg-white"
        }`}
      >
        <div className="mb-8 flex items-center gap-4">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold text-white"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            {form.name.charAt(0).toUpperCase() || <UserRound />}
          </div>

          <div>
            <h2 className="text-lg font-bold">{form.name}</h2>
            <p className="text-sm opacity-50">{form.email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-[var(--accent-color)] dark:border-gray-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-[var(--accent-color)] dark:border-gray-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Bio
            </label>
            <textarea
              name="bio"
              rows="4"
              value={form.bio}
              onChange={handleChange}
              className="w-full resize-none rounded-xl border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-[var(--accent-color)] dark:border-gray-700"
            />
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--accent-color)" }}
          >
            <Save size={18} />
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
