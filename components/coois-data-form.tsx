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
import { Plus } from "lucide-react"
import {toast} from "react-hot-toast"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

type CooisData = {
    
    id: string
    so_name: string
    po_name: string
    op_no: string
    type: string
    material_id: string
    material_name: string
    required_qty: number
    produced_qty: number
    scrap_qty: number | null
    is_deleted: boolean | null
    uploaded_at: string
    modified_at: string
}
type CooisDataResponse = {
    data: CooisData[]
    totalPages: number
    totalItems: number
}

export function CooisDataForm() {
    const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || ""
    const [cooisData, setCooisData] = React.useState<CooisData[]>([])
    const [searchTerm, setSearchTerm] = React.useState("")
    const [searchDate, setSearchDate] = React.useState("")
    const [loading, setLoading] = React.useState(true)
    const [page, setPage] = React.useState(1)
    const [totalPages, setTotalPages] = React.useState(0)
    const [totalItems, setTotalItems] = React.useState(0)
    const [isAddOpen, setIsAddOpen] = React.useState(false)
    const [submitting, setSubmitting] = React.useState(false)
    const [newItem, setNewItem] = React.useState({
        po_name: "",
        so_name: "",
        op_no: "",
        type: "",
        material_id: "",
        material_name: "",
        required_qty: "",
        produced_qty: "",
        scrap_qty: "",
    })

    const fetchCooisData = React.useCallback(async () => {
        try {
            setLoading(true)
            const response = await fetch(`${backendBase}/api/coois-data?poName=${searchTerm}&uploadedAt=${searchDate}&page=${page}`)
            const data = await response.json()
            setCooisData(data.data || [])
            setTotalPages(data.totalPages || 0)
            setTotalItems(data.totalItems?.[0]?.count || data.totalItems || 0)
        } catch (error) {
            toast.error('Error fetching COOIS data')
            console.error('Error fetching COOIS data:', error)
        } finally {
            setLoading(false)
        }
    }, [backendBase, searchTerm, searchDate, page])

    React.useEffect(() => {
        fetchCooisData()
    }, [fetchCooisData])

    const resetForm = () => {
        setNewItem({
            po_name: "",
            so_name: "",
            op_no: "",
            type: "",
            material_id: "",
            material_name: "",
            required_qty: "",
            produced_qty: "",
            scrap_qty: "",
        })
    }

    const handleAdd = async () => {
        if (!newItem.po_name || !newItem.material_id || !newItem.material_name) {
            toast.error("PO Number, Material ID, and Material Name are required")
            return
        }
        if (newItem.required_qty === "" || newItem.produced_qty === "") {
            toast.error("Required Qty and Produced Qty are required")
            return
        }

        try {
            setSubmitting(true)
            const response = await fetch(`${backendBase}/api/coois-data`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...newItem,
                    required_qty: Number(newItem.required_qty),
                    produced_qty: Number(newItem.produced_qty),
                    scrap_qty: Number(newItem.scrap_qty || 0),
                }),
            })
            const data = await response.json()
            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to add COOIS data")
            }

            toast.success("COOIS data added successfully")
            setIsAddOpen(false)
            resetForm()
            await fetchCooisData()
        } catch (error) {
            toast.error((error as Error).message || "Failed to add COOIS data")
        } finally {
            setSubmitting(false)
        }
    }

    // const filteredData = cooisData.filter(
    //     (item) =>
    //         item.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    //         item.materialName.toLowerCase().includes(searchTerm.toLowerCase())
    // )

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
                <h2 className="text-2xl font-bold tracking-tight">COOIS Data</h2>
                <p className="text-muted-foreground">
                    Here&apos;s a list of your COOIS data
                </p>
            </div>
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex flex-1 items-center space-x-2">
                        <Input
                            placeholder="Search COOIS data by PO Number..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-8 w-[250px] lg:w-[350px]"
                        />
                        <p className="text-sm text-muted-foreground">Search COOIS data by uploaded at</p>
                        <Input
                            type="date"
                            max={new Date().toISOString().split('T')[0]}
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
                            <DialogContent className="sm:max-w-[600px]">
                                <DialogHeader>
                                    <DialogTitle>Add Coois</DialogTitle>
                                    <DialogDescription>Enter the details of the Coois data you want to add.</DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-1 gap-3 py-2">
                                    <Input
                                        id="so_name"
                                        placeholder="SO Number"
                                        value={newItem.so_name}
                                        onChange={(e) => setNewItem((prev) => ({ ...prev, so_name: e.target.value }))}
                                    />
                                    <Input
                                        id="po_name"
                                        placeholder="PO Number"
                                        value={newItem.po_name}
                                        onChange={(e) => setNewItem((prev) => ({ ...prev, po_name: e.target.value }))}
                                    />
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
                                    <Input
                                        id="required_qty"
                                        type="number"
                                        placeholder="Required Qty"
                                        value={newItem.required_qty}
                                        onChange={(e) => setNewItem((prev) => ({ ...prev, required_qty: e.target.value }))}
                                    />
                                    <Input
                                        id="produced_qty"
                                        type="number"
                                        placeholder="Produced Qty"
                                        value={newItem.produced_qty}
                                        onChange={(e) => setNewItem((prev) => ({ ...prev, produced_qty: e.target.value }))}
                                    />
                                    <Input
                                        id="scrap_qty"
                                        type="number"
                                        placeholder="Scrap Qty"
                                        value={newItem.scrap_qty}
                                        onChange={(e) => setNewItem((prev) => ({ ...prev, scrap_qty: e.target.value }))}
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
                        <Button onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</Button>
                    </div>
                </div>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-center">SO Number</TableHead>
                                <TableHead className="text-center">PO Number</TableHead>
                                <TableHead className="text-center">OP Number</TableHead>
                                <TableHead className="text-center">Type</TableHead>
                                <TableHead className="text-center">Material ID</TableHead>
                                <TableHead className="text-center">Material Name</TableHead>
                                <TableHead className="text-center">Required Qty</TableHead>
                                <TableHead className="text-center">Produced Qty</TableHead>
                                <TableHead className="text-center">Scrap Qty</TableHead>
                                <TableHead className="text-center">Uploaded At</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cooisData.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="text-center">{item.so_name}</TableCell>
                                    <TableCell className="text-center">{item.po_name}</TableCell>
                                    <TableCell className="text-center">{item.op_no}</TableCell>
                                    <TableCell className="text-center">{item.type}</TableCell>
                                    <TableCell className="text-center">{item.material_id}</TableCell>
                                    <TableCell className="text-center">{item.material_name}</TableCell>
                                    <TableCell className="text-center">{item.required_qty}</TableCell>
                                    <TableCell className="text-center">{item.produced_qty}</TableCell>
                                    <TableCell className="text-center">{item.scrap_qty}</TableCell>
                                    <TableCell className="text-center">{new Date(item.uploaded_at).toISOString().replace('T', ' ').substring(0, 19)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    )
} 
