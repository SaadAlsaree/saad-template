"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLayout } from "@/contexts/layout-context"

import { useSettings } from "../hooks/use-settings"
import { profileSettingsSchema, accountSettingsSchema, notificationSettingsSchema } from "../schemas/settings.schema"
import { FormInput } from "@/components/forms/form-input"
import { FormTextarea } from "@/components/forms/form-textarea"
import { FormSwitch } from "@/components/forms/form-switch"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

export function SettingsForm() {
  const { settings } = useLayout()
  const dir = settings.direction
  const { profileData, notifications, updateProfile, updateAccount, updateNotifications } = useSettings()

  const profileForm = useForm<z.infer<typeof profileSettingsSchema>>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: profileData
  })

  const accountForm = useForm<z.infer<typeof accountSettingsSchema>>({
    resolver: zodResolver(accountSettingsSchema),
    defaultValues: {
      password: "",
      confirmPassword: ""
    }
  })

  const notificationsForm = useForm<z.infer<typeof notificationSettingsSchema>>({
    resolver: zodResolver(notificationSettingsSchema),
    defaultValues: notifications
  })

  return (
    <Tabs defaultValue="profile" className="w-full" dir={dir}>
      <TabsList>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="appearance">Appearance</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Manage your profile information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={profileForm.handleSubmit(updateProfile)} className="space-y-4">
              <FormInput
                control={profileForm.control}
                name="name"
                label="Name"
                placeholder="Enter your name"
                required
              />
              <FormInput
                control={profileForm.control}
                name="email"
                type="email"
                label="Email"
                placeholder="Enter your email"
                required
              />
              <FormTextarea
                control={profileForm.control}
                name="bio"
                label="Bio"
                placeholder="Tell us about yourself..."
                config={{
                  maxLength: 500,
                  showCharCount: true,
                  rows: 4
                }}
              />
              <Button type="submit">Save Changes</Button>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Manage your account settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={accountForm.handleSubmit(updateAccount)} className="space-y-4">
              <FormInput
                control={accountForm.control}
                name="password"
                type="password"
                label="Password"
                placeholder="New password"
                required
              />
              <FormInput
                control={accountForm.control}
                name="confirmPassword"
                type="password"
                label="Confirm Password"
                placeholder="Confirm password"
                required
              />
              <Button type="submit">Update Password</Button>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="notifications">
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Configure your notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={notificationsForm.handleSubmit(updateNotifications)} className="space-y-4">
              <FormSwitch
                control={notificationsForm.control}
                name="pushNotifications"
                label="Push Notifications"
                description="Receive push notifications for important updates"
              />
              <FormSwitch
                control={notificationsForm.control}
                name="emailAlerts"
                label="Email Alerts"
                description="Receive email alerts for important updates"
              />
              <Button type="submit">Save Preferences</Button>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="appearance">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize look and feel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <p className="text-sm text-muted-foreground">
                Choose your preferred theme
              </p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
