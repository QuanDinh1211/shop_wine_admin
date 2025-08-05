"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockWineTypes, type WineType } from "@/lib/mock-data";

export default function WineTypesPage() {
  const [wineTypes, setWineTypes] = useState<WineType[]>(mockWineTypes);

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
    console.log("Add wine type");
  };

  const handleEdit = (wineType: WineType) => {
    console.log("Edit wine type:", wineType);
  };

  const handleDelete = (wineType: WineType) => {
    console.log("Delete wine type:", wineType);
    setWineTypes(wineTypes.filter(wt => wt.id !== wineType.id));
  };

  return (
    <div>
      <Header 
        title="Wine Types" 
        description="Manage wine categories and types"
      />
      
      <div className="p-6">
        <DataTable
          data={wineTypes}
          columns={columns}
          searchPlaceholder="Search wine types..."
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          addButtonText="Add Wine Type"
        />
      </div>
    </div>
  );
}