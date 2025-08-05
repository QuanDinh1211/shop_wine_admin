"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockWines, type Wine } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function WinesPage() {
  const [wines, setWines] = useState<Wine[]>(mockWines);

  const columns = [
    {
      key: "images",
      label: "Image",
      render: (images: string[]) => (
        <div className="w-12 h-12 relative rounded-md overflow-hidden">
          <Image
            src={images[0] || "/placeholder.jpg"}
            alt="Wine"
            fill
            className="object-cover"
          />
        </div>
      )
    },
    {
      key: "name",
      label: "Name",
      sortable: true,
    },
    {
      key: "wineType",
      label: "Type",
      sortable: true,
    },
    {
      key: "country",
      label: "Country",
      sortable: true,
    },
    {
      key: "year",
      label: "Year",
      sortable: true,
    },
    {
      key: "price",
      label: "Price",
      sortable: true,
      render: (price: number) => `$${price.toFixed(2)}`
    },
    {
      key: "rating",
      label: "Rating",
      sortable: true,
      render: (rating: number) => rating ? `${rating}★` : "N/A"
    },
    {
      key: "inStock",
      label: "Status",
      render: (inStock: boolean) => (
        <Badge variant={inStock ? "default" : "secondary"}>
          {inStock ? "In Stock" : "Out of Stock"}
        </Badge>
      )
    },
    {
      key: "featured",
      label: "Featured",
      render: (featured: boolean) => (
        featured ? <Badge variant="outline">Featured</Badge> : null
      )
    }
  ];

  const handleAdd = () => {
    console.log("Add wine");
  };

  const handleEdit = (wine: Wine) => {
    console.log("Edit wine:", wine);
  };

  const handleDelete = (wine: Wine) => {
    console.log("Delete wine:", wine);
    setWines(wines.filter(w => w.id !== wine.id));
  };

  return (
    <div>
      <Header 
        title="Wine Management" 
        description="Add, edit, and manage your wine inventory"
      />
      
      <div className="p-6">
        <DataTable
          data={wines}
          columns={columns}
          searchPlaceholder="Search wines..."
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          addButtonText="Add Wine"
        />
      </div>
    </div>
  );
}