"use client"

import { UsersTable } from "@/components/admin/users/users-table"
import { UserForm } from "@/components/admin/users/user-form"
import { Button } from "@/components/ui/button"
import { Download, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useTranslation } from "react-i18next"

const mockUsers = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
    role: "admin" as const,
    status: "active" as const,
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
    role: "user" as const,
    status: "active" as const,
    createdAt: "2024-01-20"
  },
  {
    id: "3",
    name: "Charlie Brown",
    email: "charlie@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
    role: "editor" as const,
    status: "pending" as const,
    createdAt: "2024-02-01"
  },
  {
    id: "4",
    name: "Diana Prince",
    email: "diana@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diana",
    role: "user" as const,
    status: "inactive" as const,
    createdAt: "2024-02-10"
  },
  {
    id: "5",
    name: "Eve Wilson",
    email: "eve@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eve",
    role: "user" as const,
    status: "active" as const,
    createdAt: "2024-02-15"
  }
]

export default function UsersPage() {
  const { t } = useTranslation()

  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t("users.title")}</h2>
          <p className="text-muted-foreground">
            {t("users.manageUsers")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            {t("common.export")}
          </Button>
          <UserForm />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("users.searchUsers")}
            className="pl-9"
          />
        </div>
      </div>
      <UsersTable users={mockUsers} />
    </div>
  )
}
