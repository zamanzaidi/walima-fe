export type ThemeId =
  | 'classic'
  | 'emerald'
  | 'blush'
  | 'sage'
  | 'royal'
  | 'sapphire'

export const THEMES: { id: ThemeId; label: string; swatches: [string, string, string] }[] = [
  { id: 'classic', label: 'Classic', swatches: ['#fdf5e6', '#800000', '#c9a227'] },
  { id: 'emerald', label: 'Emerald', swatches: ['#f8f6f0', '#1b4d3e', '#b8860b'] },
  { id: 'blush', label: 'Blush', swatches: ['#fff8f6', '#7d2e3f', '#c9a089'] },
  { id: 'sage', label: 'Sage', swatches: ['#f7f5f0', '#3d5c4a', '#a67c52'] },
  { id: 'royal', label: 'Royal', swatches: ['#f5f3f8', '#3d2a5c', '#9a8ab8'] },
  { id: 'sapphire', label: 'Sapphire', swatches: ['#faf8f2', '#1e3a5f', '#c5a572'] },
]

export const THEME_STORAGE_KEY = 'walima-theme'

export function isThemeId(value: string): value is ThemeId {
  return THEMES.some((t) => t.id === value)
}
