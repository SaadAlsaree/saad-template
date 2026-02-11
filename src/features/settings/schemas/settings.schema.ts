import { z } from "zod"

export const profileSettingsSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  bio: z.string().optional()
})

export const accountSettingsSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters")
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
})

export const notificationSettingsSchema = z.object({
  pushNotifications: z.boolean(),
  emailAlerts: z.boolean()
})

export const appearanceSettingsSchema = z.object({
  theme: z.string().optional()
})

export type ProfileSettingsInput = z.infer<typeof profileSettingsSchema>
export type AccountSettingsInput = z.infer<typeof accountSettingsSchema>
export type NotificationSettingsInput = z.infer<typeof notificationSettingsSchema>
export type AppearanceSettingsInput = z.infer<typeof appearanceSettingsSchema>
