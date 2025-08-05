"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockCountries, type Country } from "@/lib/mock-data";

export default function CountriesPage() {
  const [countries, setCountries] = useState<Country[]>(mockCountries);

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
    console.log("Add country");
  };

  const handleEdit = (country: Country) => {
    console.log("Edit country:", country);
  };

  const handleDelete = (country: Country) => {
    console.log("Delete country:", country);
    setCountries(countries.filter(c => c.id !== country.id));
  };

  return (
    <div>
      <Header 
        title="Countries" 
        description="Manage wine origin countries"
      />
      
      <div className="p-6">
        <DataTable
          data={countries}
          columns={columns}
          searchPlaceholder="Search countries..."
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          addButtonText="Add Country"
        />
      </div>
    </div>
  );
}