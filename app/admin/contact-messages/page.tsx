"use client";

import { useState } from "react";
import { Header } from "@/components/admin/header";
import { DataTable } from "@/components/admin/data-table";
import { mockContactMessages, type ContactMessage } from "@/lib/mock-data";

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>(mockContactMessages);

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
      key: "subject",
      label: "Subject",
      sortable: true,
    },
    {
      key: "message",
      label: "Message",
      render: (message: string) => (
        <div className="max-w-xs truncate" title={message}>
          {message}
        </div>
      )
    },
    {
      key: "createdAt",
      label: "Date",
      sortable: true,
      render: (date: string) => new Date(date).toLocaleDateString()
    }
  ];

  const handleEdit = (message: ContactMessage) => {
    console.log("View message:", message);
  };

  const handleDelete = (message: ContactMessage) => {
    console.log("Delete message:", message);
    setMessages(messages.filter(m => m.id !== message.id));
  };

  return (
    <div>
      <Header 
        title="Contact Messages" 
        description="View and manage customer inquiries"
      />
      
      <div className="p-6">
        <DataTable
          data={messages}
          columns={columns}
          searchPlaceholder="Search messages..."
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}