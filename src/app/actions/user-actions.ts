"use server"

import { setCookieValue, deleteCookieValue } from "@/lib/cookies"
import type { User } from "@/types"

export async function saveUserSettings(settings: {
  theme?: string
  language?: string
  fontSize?: string
}) {
  if (settings.theme) {
    await setCookieValue("theme", settings.theme)
  }
  if (settings.language) {
    await setCookieValue("language", settings.language)
  }
  if (settings.fontSize) {
    await setCookieValue("fontSize", settings.fontSize)
  }
  return { success: true }
}

export async function saveUserToCookie(user: User) {
  await setCookieValue("user", JSON.stringify(user))
  return { success: true }
}

export async function clearUserCookie() {
  await deleteCookieValue("user")
  return { success: true }
}
