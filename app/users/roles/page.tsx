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

type RoleRow = {
  id: number
  name: string
  display_name: string
}

export default function RolesPage() {
  const [roles, setRoles] = useState<RoleRow[]>([])
  const [filter, setFilter] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadRoles = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/qco/api/roles`, {
        method: "GET",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch roles")
      }

      setRoles(data.data || [])
    } catch (err) {
      const message = (err as Error).message || "Failed to fetch roles"
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRoles()
  }, [])

  const filteredRoles = useMemo(() => {
    if (!filter.trim()) return roles
    const keyword = filter.toLowerCase()
    return roles.filter((role) =>
      [role.name, role.display_name].some((value) => String(value).toLowerCase().includes(keyword))
    )
  }, [roles, filter])

  return (
    <div className="p-4 w-full">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-4xl font-semibold">Roles</h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s a list of roles. Showing {filteredRoles.length} of {roles.length} roles.
          </p>
        </div>
        <Button onClick={() => toast("Form Add Role belum diimplementasikan.")}>
          <Plus className="mr-2 h-4 w-4" />
          Add Role
        </Button>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <Input
          placeholder="Filter roles..."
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
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Display Name</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                  Loading roles...
                </TableCell>
              </TableRow>
            )}

            {!loading && error && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-red-500">
                  {error}
                </TableCell>
              </TableRow>
            )}

            {!loading && !error && filteredRoles.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                  No roles found.
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              !error &&
              filteredRoles.map((role) => (
                <TableRow key={role.id}>
                  <TableCell>{role.id}</TableCell>
                  <TableCell className="font-medium">{role.name || "-"}</TableCell>
                  <TableCell>{role.display_name || "-"}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast("Edit role belum diimplementasikan.")}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast("Delete role belum diimplementasikan.")}>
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

