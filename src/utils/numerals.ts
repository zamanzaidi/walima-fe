import type { Lang } from '../i18n/translations'

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const

/** Eastern Arabic-Indic numerals used in Urdu (۰۱۲۳۴۵۶۷۸۹) */
export function toUrduNumerals(text: string): string {
  return text.replace(/\d/g, (digit) => URDU_DIGITS[Number(digit)]!)
}

export function formatNumerals(text: string, lang: Lang): string {
  return lang === 'ur' ? toUrduNumerals(text) : text
}

export function formatNumber(
  value: number,
  lang: Lang,
  options?: { minDigits?: number },
): string {
  const minDigits = options?.minDigits ?? 0
  const raw =
    minDigits > 0
      ? String(Math.max(0, value)).padStart(minDigits, '0')
      : String(value)
  return formatNumerals(raw, lang)
}

export function localizeDeep<T>(value: T, lang: Lang): T {
  if (lang !== 'ur') return value
  if (typeof value === 'string') return toUrduNumerals(value) as T
  if (Array.isArray(value)) {
    return value.map((item) => localizeDeep(item, lang)) as T
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        localizeDeep(entry, lang),
      ]),
    ) as T
  }
  return value
}
