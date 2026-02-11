"use client"

import { useState } from "react"

import type { ProfileSettings, NotificationSettings } from "../types/settings.types"
import type { ProfileSettingsInput, NotificationSettingsInput } from "../schemas/settings.schema"

export function useSettings() {
  const [profileData, setProfileData] = useState<ProfileSettings>({
    name: "Admin User",
    email: "admin@example.com",
    bio: "Software developer and admin"
  })

  const [notifications, setNotifications] = useState({
    pushNotifications: true,
    emailAlerts: true
  })

  const updateProfile = (data: ProfileSettingsInput) => {
    console.log("Updating profile:", data)
    setProfileData(data as ProfileSettings)
  }

  const updateAccount = () => {
    console.log("Updating account password")
  }

  const updateNotifications = (data: NotificationSettingsInput) => {
    console.log("Updating notifications:", data)
    setNotifications(data as NotificationSettings)
  }

  return {
    profileData,
    notifications,
    updateProfile,
    updateAccount,
    updateNotifications
  }
}
