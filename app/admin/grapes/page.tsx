"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockGrapes, type Grape } from "@/lib/mock-data";

export default function GrapesPage() {
  const [grapes, setGrapes] = useState<Grape[]>(mockGrapes);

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
    console.log("Add grape");
  };

  const handleEdit = (grape: Grape) => {
    console.log("Edit grape:", grape);
  };

  const handleDelete = (grape: Grape) => {
    console.log("Delete grape:", grape);
    setGrapes(grapes.filter(g => g.id !== grape.id));
  };

  return (
    <div>
      <Header 
        title="Grape Varieties" 
        description="Manage grape types and varieties"
      />
      
      <div className="p-6">
        <DataTable
          data={grapes}
          columns={columns}
          searchPlaceholder="Search grapes..."
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          addButtonText="Add Grape"
        />
      </div>
    </div>
  );
}