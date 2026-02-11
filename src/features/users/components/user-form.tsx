"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { Plus } from "lucide-react"

import { FormInput } from "@/components/forms/form-input"
import { FormSelect } from "@/components/forms/form-select"
import { createUserSchema } from "../schemas/user.schema"
import type { CreateUserInput } from "../types/user.types"
import type { FormOption } from "@/types/base-form"

interface UserFormProps {
  onSubmit?: (user: CreateUserInput) => void
}

const roleOptions: FormOption[] = [
  { value: "user", label: "User" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" }
]

const statusOptions: FormOption[] = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "pending", label: "Pending" }
]

export function UserForm({ onSubmit }: UserFormProps) {
  const [open, setOpen] = useState(false)

  const form = useForm<z.infer<typeof createUserSchema>>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "user",
      status: "active"
    }
  })

  const handleSubmit = (data: z.infer<typeof createUserSchema>) => {
    onSubmit?.(data as CreateUserInput)
    setOpen(false)
    form.reset()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>
              Create a new user account. Click save when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <FormInput
              control={form.control}
              name="name"
              label="Name"
              placeholder="Enter user name"
              required
            />
            <FormInput
              control={form.control}
              name="email"
              type="email"
              label="Email"
              placeholder="Enter user email"
              required
            />
            <FormSelect
              control={form.control}
              name="role"
              label="Role"
              placeholder="Select role"
              options={roleOptions}
              required
            />
            <FormSelect
              control={form.control}
              name="status"
              label="Status"
              placeholder="Select status"
              options={statusOptions}
              required
            />
          </div>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
