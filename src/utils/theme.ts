import type { Theme } from "../types/theme";

const flipTheme = (current: Theme) => (current === "light" ? "dark" : "light");

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

const getOsTheme = (): Theme => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export { isTheme, flipTheme, getOsTheme };
