import { useMemo } from "react"

import type { User } from "../types/user.types"

export function useUsers() {
  const users = useMemo<User[]>(() => [
    {
      id: "1",
      name: "Alice Johnson",
      email: "alice@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
      role: "admin",
      status: "active",
      createdAt: "2024-01-15"
    },
    {
      id: "2",
      name: "Bob Smith",
      email: "bob@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
      role: "user",
      status: "active",
      createdAt: "2024-01-20"
    },
    {
      id: "3",
      name: "Charlie Brown",
      email: "charlie@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
      role: "editor",
      status: "pending",
      createdAt: "2024-02-01"
    },
    {
      id: "4",
      name: "Diana Prince",
      email: "diana@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diana",
      role: "user",
      status: "inactive",
      createdAt: "2024-02-10"
    },
    {
      id: "5",
      name: "Eve Wilson",
      email: "eve@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eve",
      role: "user",
      status: "active",
      createdAt: "2024-02-15"
    }
  ], [])

  const createUser = (user: Omit<User, "id" | "avatar" | "createdAt">) => {
    console.log("Creating user:", user)
  }

  const updateUser = (id: string, user: Partial<Omit<User, "id" | "avatar" | "createdAt">>) => {
    console.log("Updating user:", id, user)
  }

  const deleteUser = (id: string) => {
    console.log("Deleting user:", id)
  }

  return { users, createUser, updateUser, deleteUser }
}
