
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ThemeContext = createContext(null);

const defaultPreferences = {
  theme: "light",
  accentColor: "#7c3aed",
  name: "Shabil",
  email: "shabil@gmail.com",
  bio: "React developer and technology enthusiast.",
};

export function ThemeProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem("userPreferences");

      return saved
        ? { ...defaultPreferences, ...JSON.parse(saved) }
        : { ...defaultPreferences };
    } catch {
      return { ...defaultPreferences };
    }
  });

  const [systemDark, setSystemDark] = useState(
    () =>
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const isDark =
    preferences.theme === "system"
      ? systemDark
      : preferences.theme === "dark";

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (event) => {
      setSystemDark(event.matches);
    };

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);

    document.documentElement.style.setProperty(
      "--accent-color",
      preferences.accentColor
    );
  }, [isDark, preferences.accentColor]);

  useEffect(() => {
    localStorage.setItem(
      "userPreferences",
      JSON.stringify(preferences)
    );
  }, [preferences]);

  const setTheme = (theme) => {
    setPreferences((prev) => ({ ...prev, theme }));
  };

  const setAccentColor = (accentColor) => {
    setPreferences((prev) => ({ ...prev, accentColor }));
  };

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const updateProfile = (updatedData) => {
    setPreferences((prev) => ({ ...prev, ...updatedData }));
  };

  const resetPreferences = () => {
    setPreferences({ ...defaultPreferences });
  };

  return (
    <ThemeContext.Provider
      value={{
        preferences,
        isDark,
        setTheme,
        setAccentColor,
        toggleTheme,
        updateProfile,
        resetPreferences,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
