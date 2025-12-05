import { DataTable } from "@/components/generics/table"
import type { ColumnDef } from "@tanstack/react-table"
import { Badge } from "@/components/ui/badge"

type Order = {
  id: string
  customer: string
  date: string
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  payment: "paid" | "unpaid" | "refunded"
  items: number
}

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "id",
    header: "Order ID",
    cell: ({ row }) => {
      return <div className="font-mono text-sm">#{row.getValue("id")}</div>
    },
  },
  {
    accessorKey: "customer",
    header: "Customer",
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      const date = new Date(row.getValue("date"))
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    },
  },
  {
    accessorKey: "items",
    header: "Items",
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("total"))
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
      return <div className="font-medium">{formatted}</div>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
  
      
      return (
        <Badge >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      )
    },
  },
  {
    accessorKey: "payment",
    header: "Payment",
    cell: ({ row }) => {
      const payment = row.getValue("payment") as string
  
      
      return (
        <Badge>
          {payment.charAt(0).toUpperCase() + payment.slice(1)}
        </Badge>
      )
    },
  },
]

const orders: Order[] = [
  {
    id: "ORD-2024-001",
    customer: "John Smith",
    date: "2024-03-15",
    total: 149.99,
    status: "delivered",
    payment: "paid",
    items: 3,
  },
  {
    id: "ORD-2024-002",
    customer: "Emma Johnson",
    date: "2024-03-16",
    total: 299.99,
    status: "processing",
    payment: "paid",
    items: 5,
  },
  {
    id: "ORD-2024-003",
    customer: "Michael Brown",
    date: "2024-03-17",
    total: 89.99,
    status: "pending",
    payment: "unpaid",
    items: 2,
  },
  // Add more orders...
]

export function OrdersTable() {
  return (
    <DataTable
      columns={columns}
      data={orders}
      searchPlaceholder="Search orders by ID or customer..."
      showSearch={true}
      showExport={true}
      showPagination={true}
      defaultPageSize={20}
      pageSizeOptions={[10, 20, 50, 100]}
    />
  )
}