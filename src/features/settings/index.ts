export { SettingsPage } from "./components/settings-page"
export { SettingsForm } from "./components/settings-form"
export { ThemeToggle } from "./components/theme-toggle"
export { useSettings } from "./hooks/use-settings"
export { profileSettingsSchema, accountSettingsSchema, notificationSettingsSchema, appearanceSettingsSchema } from "./schemas/settings.schema"

export type { ProfileSettings, AccountSettings, NotificationSettings, AppearanceSettings, SettingsData } from "./types/settings.types"
export type { ProfileSettingsInput, AccountSettingsInput, NotificationSettingsInput, AppearanceSettingsInput } from "./schemas/settings.schema"
