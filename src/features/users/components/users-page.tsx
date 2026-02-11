"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { EmptyState } from "@/components/empty-state"

import { UsersTable } from "./users-table"
import { UserForm } from "./user-form"
import { useUsers } from "../hooks/use-users"

export function UsersPage() {
  const { t } = useTranslation()
  const { users, createUser } = useUsers()
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
          <Button variant="outline" disabled>
            Export
          </Button>
          <UserForm onSubmit={createUser} />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Input
            placeholder={t("users.searchUsers") || "Search users..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <EmptyState
          title={t("users.noUsers") || "No users found"}
          description={t("users.noUsersDescription") || "Try adjusting your search or add a new user"}
          actionLabel={t("users.addUser") || "Add User"}
          onAction={() => {}}
        />
      ) : (
        <UsersTable users={filteredUsers} />
      )}
    </div>
  )
}
