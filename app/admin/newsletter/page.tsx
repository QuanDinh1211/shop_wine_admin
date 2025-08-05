"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockNewsletterSubscribers, type NewsletterSubscriber } from "@/lib/mock-data";

export default function NewsletterPage() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(mockNewsletterSubscribers);

  const columns = [
    {
      key: "id",
      label: "ID",
      sortable: true,
    },
    {
      key: "email",
      label: "Email",
      sortable: true,
    },
    {
      key: "subscribedAt",
      label: "Subscribed Date",
      sortable: true,
      render: (date: string) => new Date(date).toLocaleDateString()
    }
  ];

  const handleDelete = (subscriber: NewsletterSubscriber) => {
    console.log("Delete subscriber:", subscriber);
    setSubscribers(subscribers.filter(s => s.id !== subscriber.id));
  };

  return (
    <div>
      <Header 
        title="Newsletter Subscribers" 
        description="Manage newsletter email subscriptions"
      />
      
      <div className="p-6">
        <DataTable
          data={subscribers}
          columns={columns}
          searchPlaceholder="Search subscribers..."
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}