"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockPairings, type Pairing } from "@/lib/mock-data";

export default function PairingsPage() {
  const [pairings, setPairings] = useState<Pairing[]>(mockPairings);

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
    }
  ];

  const handleAdd = () => {
    console.log("Add pairing");
  };

  const handleEdit = (pairing: Pairing) => {
    console.log("Edit pairing:", pairing);
  };

  const handleDelete = (pairing: Pairing) => {
    console.log("Delete pairing:", pairing);
    setPairings(pairings.filter(p => p.id !== pairing.id));
  };

  return (
    <div>
      <Header 
        title="Food Pairings" 
        description="Manage wine and food pairing suggestions"
      />
      
      <div className="p-6">
        <DataTable
          data={pairings}
          columns={columns}
          searchPlaceholder="Search pairings..."
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          addButtonText="Add Pairing"
        />
      </div>
    </div>
  );
}