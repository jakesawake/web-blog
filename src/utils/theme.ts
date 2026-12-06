import type { Theme } from "../types/theme";

const flipTheme = (current: Theme) => (current === "light" ? "dark" : "light");

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

export { isTheme, flipTheme };
