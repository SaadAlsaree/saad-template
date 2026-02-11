export interface ProfileSettings {
  name: string
  email: string
  bio: string
}

export interface AccountSettings {
  password: string
  confirmPassword: string
}

export interface NotificationSettings {
  pushNotifications: boolean
  emailAlerts: boolean
}

export interface AppearanceSettings {
  theme: string
}

export interface SettingsData {
  profile: ProfileSettings
  account: AccountSettings
  notifications: NotificationSettings
  appearance: AppearanceSettings
}
