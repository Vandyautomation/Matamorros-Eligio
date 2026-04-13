"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "react-hot-toast"
import { Plus } from "lucide-react"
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

type RoutingData = {
  id: string
  material_id: string
  material_name: string
  mrpcn: string | null
  net_weight: number | null
  gross_weight: number | null
  shoot_weight: number | null
  cvt: number
  ct: number
  created_at: string
  scheduler: string
}

export function RoutingDataForm() {
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || ""
  const [routingData, setRoutingData] = React.useState<RoutingData[]>([])
  const [searchTerm, setSearchTerm] = React.useState("")
  const [searchDate, setSearchDate] = React.useState("")
  const [loading, setLoading] = React.useState(true)
  const [page, setPage] = React.useState(1)
  const [totalPages, setTotalPages] = React.useState(0)
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const [newItem, setNewItem] = React.useState({
    scheduler: "Coating",
    material_id: "",
    material_name: "",
    ct: "",
    cvt: "1",
  })

  const schedulerOptions = ["Coating", "Metalizing", "Spray Painting", "Injection"]

  const fetchRoutingData = React.useCallback(async () => {
    try {
      setLoading(true)
      const query = new URLSearchParams({
        materialId: searchTerm,
        uploadedAt: searchDate,
        page: String(page),
      })
      const response = await fetch(`${backendBase}/api/routing-data?${query.toString()}`)
      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err?.error || "Failed to fetch routing data")
      }
      const data = await response.json()
      setRoutingData(data.data || [])
      setTotalPages(data.totalPages || 0)
    } catch (error) {
      toast.error((error as Error).message || "Error fetching routing data")
      console.error("Error fetching routing data:", error)
    } finally {
      setLoading(false)
    }
  }, [backendBase, searchTerm, searchDate, page])

  React.useEffect(() => {
    fetchRoutingData()
  }, [fetchRoutingData])

  const resetForm = () => {
    setNewItem({
      scheduler: "Coating",
      material_id: "",
      material_name: "",
      ct: "",
      cvt: "1",
    })
  }

  const handleAdd = async () => {
    if (!newItem.scheduler || !newItem.material_id || !newItem.material_name) {
      toast.error("Scheduler, Material ID, and Material Name are required")
      return
    }
    if (newItem.ct === "" || newItem.cvt === "") {
      toast.error("CT and CVT are required")
      return
    }

    try {
      setSubmitting(true)
      const response = await fetch(`${backendBase}/api/routing-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newItem,
          ct: Number(newItem.ct),
          cvt: Number(newItem.cvt),
        }),
      })
      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to add routing data")
      }

      toast.success("Routing data added successfully")
      setIsAddOpen(false)
      resetForm()
      await fetchRoutingData()
    } catch (error) {
      toast.error((error as Error).message || "Failed to add routing data")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Routing Data</h2>
        <p className="text-muted-foreground">Here&apos;s a list of your routing data</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-1 items-center space-x-2">
            <Input
              placeholder="Search routing data by material id..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-8 w-[250px] lg:w-[350px]"
            />
            <p className="text-sm text-muted-foreground">Search routing data by uploaded at</p>
            <Input
              type="date"
              max={new Date().toISOString().split("T")[0]}
              value={searchDate}
              onChange={(e) => setSearchDate(e.target.value)}
              className="h-8 w-[150px] lg:w-[150px]"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[520px]">
                <DialogHeader>
                  <DialogTitle>Add Routing</DialogTitle>
                  <DialogDescription>Enter the details of the routing data you want to add.</DialogDescription>
                </DialogHeader>
                <div className="grid grid-cols-1 gap-3 py-2">
                  <Input
                    id="material_id"
                    placeholder="Material ID"
                    value={newItem.material_id}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, material_id: e.target.value }))}
                  />
                  <Input
                    id="material_name"
                    placeholder="Material Name"
                    value={newItem.material_name}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, material_name: e.target.value }))}
                  />
                  <Select
                    value={newItem.scheduler}
                    onValueChange={(value) => setNewItem((prev) => ({ ...prev, scheduler: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Scheduler" />
                    </SelectTrigger>
                    <SelectContent>
                      {schedulerOptions.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    id="cvt"
                    type="number"
                    placeholder="CVT"
                    value={newItem.cvt}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, cvt: e.target.value }))}
                  />
                  <Input
                    id="ct"
                    type="number"
                    placeholder="CT"
                    value={newItem.ct}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, ct: e.target.value }))}
                  />
                </div>
                <DialogFooter>
                  <Button onClick={handleAdd} disabled={submitting}>
                    {submitting ? "Saving..." : "Save"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</Button>
            <p className="text-sm text-muted-foreground">Page {page} of {totalPages}</p>
            <Button onClick={() => setPage(page + 1)} disabled={page === totalPages || totalPages === 0}>Next</Button>
          </div>
        </div>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center">Material</TableHead>
                <TableHead className="text-center">Material Name</TableHead>
                <TableHead className="text-center">MRPCN</TableHead>
                <TableHead className="text-center">Net Weight</TableHead>
                <TableHead className="text-center">Gross Weight</TableHead>
                <TableHead className="text-center">Shoot Weight</TableHead>
                <TableHead className="text-center">CVT</TableHead>
                <TableHead className="text-center">CT</TableHead>
                <TableHead className="text-center">Scheduler</TableHead>
                <TableHead className="text-center">Uploaded At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {routingData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="text-center">{item.material_id}</TableCell>
                  <TableCell className="text-center">{item.material_name}</TableCell>
                  <TableCell className="text-center">{item.mrpcn}</TableCell>
                  <TableCell className="text-center">{item.net_weight}</TableCell>
                  <TableCell className="text-center">{item.gross_weight}</TableCell>
                  <TableCell className="text-center">{item.shoot_weight}</TableCell>
                  <TableCell className="text-center">{item.cvt}</TableCell>
                  <TableCell className="text-center">{item.ct}</TableCell>
                  <TableCell className="text-center">{item.scheduler}</TableCell>
                  <TableCell className="text-center">{new Date(item.created_at).toISOString().replace("T", " ").substring(0, 19)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
