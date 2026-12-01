/** The three built-in themes offered by the switcher. */
export type ThemeChoice = 'dark' | 'light' | 'system'

export const THEMES: ReadonlyArray<{ id: ThemeChoice; label: string }> = [
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
  { id: 'system', label: 'System' },
]

export const DEFAULT_THEME: ThemeChoice = 'dark'
