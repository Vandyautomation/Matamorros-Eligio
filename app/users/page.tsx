"use client"

import { useEffect, useMemo, useState } from "react"
import { MoreHorizontal, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "react-hot-toast"

type UserRow = {
  id: number
  UserName: string
  UserRFID: string
  UserGroup: string
  UserLoc: string
  role_name?: string
  role_display_name?: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserRow[]>([])
  const [filter, setFilter] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadUsers = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch users")
      }

      setUsers(data.data || [])
    } catch (err) {
      const message = (err as Error).message || "Failed to fetch users"
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const filteredUsers = useMemo(() => {
    if (!filter.trim()) return users
    const keyword = filter.toLowerCase()
    return users.filter((user) =>
      [user.UserName, user.UserRFID, user.role_name, user.role_display_name, user.UserGroup, user.UserLoc]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword))
    )
  }, [users, filter])

  return (
    <div className="p-4 w-full">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-4xl font-semibold">Users</h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s a list of your users. Showing {filteredUsers.length} of {users.length} users.
          </p>
        </div>
        <Button onClick={() => toast("Form Add User belum diimplementasikan.")}>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <Input
          placeholder="Filter users..."
          className="max-w-sm"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
        <Button variant="outline" onClick={() => setFilter("")}>
          Clear
        </Button>
      </div>

      <div className="mt-4 rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User Name</TableHead>
              <TableHead>NIK</TableHead>
              <TableHead>Andon Role</TableHead>
              <TableHead>QCO Role</TableHead>
              <TableHead>Group</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  Loading users...
                </TableCell>
              </TableRow>
            )}

            {!loading && error && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-red-500">
                  {error}
                </TableCell>
              </TableRow>
            )}

            {!loading && !error && filteredUsers.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              !error &&
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.UserName || "-"}</TableCell>
                  <TableCell>{user.UserRFID || "-"}</TableCell>
                  <TableCell>{user.role_name || "-"}</TableCell>
                  <TableCell>{user.role_display_name || "-"}</TableCell>
                  <TableCell>{user.UserGroup || "-"}</TableCell>
                  <TableCell>{user.UserLoc || "-"}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast("Edit user belum diimplementasikan.")}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast("Delete user belum diimplementasikan.")}>
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

