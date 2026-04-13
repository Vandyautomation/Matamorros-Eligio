"use client"

import { useEffect, useMemo, useState } from "react"
import { MoreHorizontal, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "react-hot-toast"

type UserRow = {
  id: number
  UserName: string
  UserRFID: string
  UserGroup: string
  UserLoc: string
  UserDept?: string
  UserUAP?: string
  role_name?: string
  role_display_name?: string
}

type RoleRow = {
  id: number
  name: string
  display_name: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserRow[]>([])
  const [roles, setRoles] = useState<RoleRow[]>([])
  const [filter, setFilter] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [newUser, setNewUser] = useState({
    UserName: "",
    password: "",
    confirmPassword: "",
    UserRFID: "",
    role_id: "",
    andonRole: "",
    UserGroup: "",
    UserLoc: "",
    UserUAP: "",
  })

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

  useEffect(() => {
    const loadRoles = async () => {
      try {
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
        toast.error((err as Error).message || "Failed to fetch roles")
      }
    }

    loadRoles()
  }, [])

  const resetNewUserForm = () => {
    setNewUser({
      UserName: "",
      password: "",
      confirmPassword: "",
      UserRFID: "",
      role_id: "",
      andonRole: "",
      UserGroup: "",
      UserLoc: "",
      UserUAP: "",
    })
  }

  const andonRoleOptions = useMemo(() => {
    const fromUsers = users.map((item) => item.UserDept).filter(Boolean) as string[]
    return Array.from(new Set(["OperatorBahan", "Mechanic", "SPV Production", ...fromUsers]))
  }, [users])

  const uapOptions = useMemo(() => {
    const fromUsers = users.map((item) => item.UserUAP).filter(Boolean) as string[]
    return Array.from(new Set(["M", "SP", "UV", ...fromUsers]))
  }, [users])

  const groupOptions = useMemo(() => {
    const fromUsers = users.map((item) => item.UserGroup).filter(Boolean)
    return Array.from(new Set(["A", "B", "C", ...fromUsers]))
  }, [users])

  const locationOptions = useMemo(() => {
    const fromUsers = users.map((item) => item.UserLoc).filter(Boolean)
    return Array.from(new Set(fromUsers))
  }, [users])

  const handleAddUser = async () => {
    if (!newUser.UserName.trim() || !newUser.password || !newUser.UserRFID.trim() || !newUser.role_id) {
      toast.error("User Name, Password, NIK, dan Role wajib diisi")
      return
    }
    if (newUser.password !== newUser.confirmPassword) {
      toast.error("Password dan Confirm Password tidak sama")
      return
    }

    const roleIdNumber = Number(newUser.role_id)
    if (!Number.isFinite(roleIdNumber) || roleIdNumber <= 0) {
      toast.error("Role tidak valid")
      return
    }

    try {
      setCreating(true)
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          UserName: newUser.UserName.trim(),
          password: newUser.password,
          UserRFID: newUser.UserRFID.trim(),
          role_id: roleIdNumber,
          UserGroup: newUser.UserGroup.trim(),
          UserLoc: newUser.UserLoc.trim(),
          UserUAP: newUser.UserUAP.trim(),
          UserDept: newUser.andonRole.trim(),
        }),
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to create user")
      }

      toast.success("User berhasil ditambahkan")
      setIsAddOpen(false)
      resetNewUserForm()
      await loadUsers()
    } catch (err) {
      toast.error((err as Error).message || "Failed to create user")
    } finally {
      setCreating(false)
    }
  }

  const filteredUsers = useMemo(() => {
    if (!filter.trim()) return users
    const keyword = filter.toLowerCase()
    return users.filter((user) =>
      [user.UserName, user.UserRFID, user.UserDept, user.role_name, user.role_display_name, user.UserGroup, user.UserLoc]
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
        <Dialog
          open={isAddOpen}
          onOpenChange={(open) => {
            setIsAddOpen(open)
            if (!open) resetNewUserForm()
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[760px] max-w-[92vw] gap-0 rounded-xl border border-zinc-300 bg-white p-0 shadow-2xl [&>button]:right-5 [&>button]:top-5 [&>button]:opacity-60">
            <DialogHeader className="px-8 pb-1 pt-8">
              <DialogTitle className="text-[38px] font-semibold leading-tight text-zinc-900">Add New User</DialogTitle>
              <DialogDescription className="pt-1 text-[15px] text-zinc-500">Enter the details of the new user here. Click save when you&apos;re done.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-[145px_1fr] items-center gap-x-5 gap-y-4 px-8 py-6">
              <Label htmlFor="user-name" className="text-right text-[17px] font-normal text-zinc-900">
                User Name
              </Label>
              <div>
                <Input
                  id="user-name"
                  className="h-11 rounded-md border-zinc-300 bg-white text-[16px]"
                  value={newUser.UserName}
                  onChange={(event) => setNewUser((prev) => ({ ...prev, UserName: event.target.value }))}
                  placeholder=""
                />
              </div>
              <Label htmlFor="user-rfid" className="text-right text-[17px] font-normal text-zinc-900">
                NIK
              </Label>
              <div>
                <Input
                  id="user-rfid"
                  className="h-11 rounded-md border-zinc-300 bg-white text-[16px]"
                  value={newUser.UserRFID}
                  onChange={(event) => setNewUser((prev) => ({ ...prev, UserRFID: event.target.value }))}
                  placeholder=""
                />
              </div>
              <Label htmlFor="user-password" className="text-right text-[17px] font-normal text-zinc-900">
                Password
              </Label>
              <div>
                <Input
                  id="user-password"
                  type="password"
                  className="h-11 rounded-md border-zinc-300 bg-white text-[16px]"
                  value={newUser.password}
                  onChange={(event) => setNewUser((prev) => ({ ...prev, password: event.target.value }))}
                  placeholder=""
                />
              </div>
              <Label htmlFor="confirm-password" className="text-right text-[17px] font-normal text-zinc-900">
                Confirm Password
              </Label>
              <div>
                <Input
                  id="confirm-password"
                  type="password"
                  className="h-11 rounded-md border-zinc-300 bg-white text-[16px]"
                  value={newUser.confirmPassword}
                  onChange={(event) => setNewUser((prev) => ({ ...prev, confirmPassword: event.target.value }))}
                  placeholder=""
                />
              </div>
              <Label className="text-right text-[17px] font-normal text-zinc-900">QCO Role</Label>
              <div>
                <Select
                  value={newUser.role_id}
                  onValueChange={(value) => setNewUser((prev) => ({ ...prev, role_id: value }))}
                >
                  <SelectTrigger className="h-11 rounded-md border-zinc-300 bg-white text-[16px]">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={String(role.id)}>
                        {role.display_name || role.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Label className="text-right text-[17px] font-normal text-zinc-900">Andon Role</Label>
              <div>
                <Select
                  value={newUser.andonRole}
                  onValueChange={(value) => setNewUser((prev) => ({ ...prev, andonRole: value }))}
                >
                  <SelectTrigger className="h-11 rounded-md border-zinc-300 bg-white text-[16px]">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {andonRoleOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Label className="text-right text-[17px] font-normal text-zinc-900">UAP</Label>
              <div>
                <Select
                  value={newUser.UserUAP}
                  onValueChange={(value) => setNewUser((prev) => ({ ...prev, UserUAP: value }))}
                >
                  <SelectTrigger className="h-11 rounded-md border-zinc-300 bg-white text-[16px]">
                    <SelectValue placeholder="Select a UAP" />
                  </SelectTrigger>
                  <SelectContent>
                    {uapOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Label className="text-right text-[17px] font-normal text-zinc-900">Group</Label>
              <div>
                <Select
                  value={newUser.UserGroup}
                  onValueChange={(value) => setNewUser((prev) => ({ ...prev, UserGroup: value }))}
                >
                  <SelectTrigger className="h-11 rounded-md border-zinc-300 bg-white text-[16px]">
                    <SelectValue placeholder="Select a group" />
                  </SelectTrigger>
                  <SelectContent>
                    {groupOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Label htmlFor="user-location" className="text-right text-[17px] font-normal text-zinc-900">
                Location
              </Label>
              <div>
                <Input
                  id="user-location"
                  list="user-location-options"
                  className="h-11 rounded-md border-zinc-300 bg-white text-[16px]"
                  value={newUser.UserLoc}
                  onChange={(event) => setNewUser((prev) => ({ ...prev, UserLoc: event.target.value }))}
                  placeholder="Location"
                />
                <datalist id="user-location-options">
                  {locationOptions.map((option) => (
                    <option key={option} value={option} />
                  ))}
                </datalist>
              </div>
            </div>
            <DialogFooter className="px-8 pb-7">
              <Button className="h-11 rounded-md bg-black px-6 text-[16px] font-medium text-white hover:bg-black/90" onClick={handleAddUser} disabled={creating}>
                {creating ? "Saving..." : "Add user"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
                  <TableCell>{user.UserDept || "-"}</TableCell>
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
