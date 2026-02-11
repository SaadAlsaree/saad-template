export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: UserRole
  status: UserStatus
  createdAt: string
}

export type UserRole = "admin" | "user" | "editor"
export type UserStatus = "active" | "inactive" | "pending"

export interface CreateUserInput {
  name: string
  email: string
  role: UserRole
  status: UserStatus
}

export interface UpdateUserInput extends Partial<CreateUserInput> {
  id: string
}
