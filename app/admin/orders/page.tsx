"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockOrders, type Order } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "secondary";
      case "processing": return "outline";
      case "shipped": return "default";
      case "delivered": return "default";
      case "cancelled": return "destructive";
      default: return "secondary";
    }
  };

  const columns = [
    {
      key: "orderCode",
      label: "Order Code",
      sortable: true,
    },
    {
      key: "customerName",
      label: "Customer",
      sortable: true,
    },
    {
      key: "email",
      label: "Email",
      sortable: true,
    },
    {
      key: "totalAmount",
      label: "Total",
      sortable: true,
      render: (amount: number) => `$${amount.toFixed(2)}`
    },
    {
      key: "status",
      label: "Status",
      render: (status: string) => (
        <Badge variant={getStatusColor(status)}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Badge>
      )
    },
    {
      key: "orderDate",
      label: "Date",
      sortable: true,
      render: (date: string) => new Date(date).toLocaleDateString()
    },
    {
      key: "paymentMethod",
      label: "Payment",
      render: (method: string) => method.toUpperCase()
    }
  ];

  const handleEdit = (order: Order) => {
    console.log("Edit order:", order);
  };

  const handleDelete = (order: Order) => {
    console.log("Delete order:", order);
    setOrders(orders.filter(o => o.id !== order.id));
  };

  return (
    <div>
      <Header 
        title="Order Management" 
        description="View and manage customer orders"
      />
      
      <div className="p-6">
        <DataTable
          data={orders}
          columns={columns}
          searchPlaceholder="Search orders..."
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}