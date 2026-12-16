import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const EN_MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const

/** Industrial-clean date: zh -> 2026.12.16, en -> DEC 16, 2026 */
export function formatDate(isoDate: string, locale: "zh" | "en"): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate

  const year = date.getUTCFullYear()
  const month = date.getUTCMonth() + 1
  const day = date.getUTCDate()

  if (locale === "zh") {
    return `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")}`
  }

  return `${EN_MONTHS[month - 1]} ${day}, ${year}`
}
