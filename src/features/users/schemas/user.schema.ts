import { z } from "zod"

export const userRoleEnum = z.enum(["admin", "user", "editor"])
export const userStatusEnum = z.enum(["active", "inactive", "pending"])

export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role: userRoleEnum,
  status: userStatusEnum
})

export const updateUserSchema = z.object({
  id: z.string(),
  name: z.string().min(2, "Name must be at least 2 characters").optional(),
  email: z.string().email("Invalid email address").optional(),
  role: userRoleEnum.optional(),
  status: userStatusEnum.optional()
})

export const deleteUserSchema = z.object({
  id: z.string()
})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type DeleteUserInput = z.infer<typeof deleteUserSchema>
