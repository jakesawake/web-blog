import type { Theme } from "../types/theme";
import { MdLightMode, MdDarkMode } from "react-icons/md";

type ToggleThemeProps = {
  theme: Theme;
  onThemeToggle: () => void;
};

export default function ToggleTheme({
  theme,
  onThemeToggle,
}: ToggleThemeProps) {
  return (
    <button
      className="text-icon"
      type="button"
      aria-label={
        theme === "light" ? "switch to dark theme" : "switch to light theme"
      }
      onClick={onThemeToggle}
    >
      {theme === "light" ? (
        <MdLightMode className="size-10" />
      ) : (
        <MdDarkMode className="size-10" />
      )}
    </button>
  );
}
