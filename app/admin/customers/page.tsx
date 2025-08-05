"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockCustomers, type Customer } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);

  const columns = [
    {
      key: "id",
      label: "ID",
      sortable: true,
    },
    {
      key: "name",
      label: "Name",
      sortable: true,
    },
    {
      key: "email",
      label: "Email",
      sortable: true,
    },
    {
      key: "isAdmin",
      label: "Role",
      render: (isAdmin: boolean) => (
        <Badge variant={isAdmin ? "default" : "secondary"}>
          {isAdmin ? "Admin" : "Customer"}
        </Badge>
      )
    },
    {
      key: "createdAt",
      label: "Joined",
      sortable: true,
      render: (date: string) => new Date(date).toLocaleDateString()
    }
  ];

  const handleEdit = (customer: Customer) => {
    console.log("Edit customer:", customer);
  };

  const handleDelete = (customer: Customer) => {
    console.log("Delete customer:", customer);
    setCustomers(customers.filter(c => c.id !== customer.id));
  };

  return (
    <div>
      <Header 
        title="Customer Management" 
        description="View and manage customer accounts"
      />
      
      <div className="p-6">
        <DataTable
          data={customers}
          columns={columns}
          searchPlaceholder="Search customers..."
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}