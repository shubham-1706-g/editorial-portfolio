export type Theme = "crimson" | "cobalt"

export const THEMES: { id: Theme; label: string; tagline: string; swatch: string }[] = [
  { id: "crimson", label: "Crimson", tagline: "the editorial", swatch: "#c1121f" },
  { id: "cobalt", label: "Cobalt", tagline: "the blueprint", swatch: "#2430dd" },
]

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem("theme", theme)
  } catch {
    /* private mode — non-fatal */
  }
}
