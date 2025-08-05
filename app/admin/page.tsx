import { Header } from "@/components/admin/header";
import { StatsCard } from "@/components/admin/stats-card";
import { Wine, Users, ShoppingCart, Mail } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div>
      <Header 
        title="Dashboard" 
        description="Welcome to your wine shop admin panel"
      />
      
      <div className="p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Wines"
            value="156"
            change={{ value: "12% from last month", type: "increase" }}
            icon={<Wine className="w-8 h-8" />}
          />
          <StatsCard
            title="Total Customers"
            value="2,834"
            change={{ value: "8% from last month", type: "increase" }}
            icon={<Users className="w-8 h-8" />}
          />
          <StatsCard
            title="Total Orders"
            value="1,247"
            change={{ value: "3% from last month", type: "decrease" }}
            icon={<ShoppingCart className="w-8 h-8" />}
          />
          <StatsCard
            title="Newsletter Subscribers"
            value="5,692"
            change={{ value: "15% from last month", type: "increase" }}
            icon={<Mail className="w-8 h-8" />}
          />
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">Order #WS-2024-001</p>
                  <p className="text-sm text-gray-600">John Doe • $1,070.00</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Shipped
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">Order #WS-2024-002</p>
                  <p className="text-sm text-gray-600">Sarah Wilson • $450.00</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Processing
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">Order #WS-2024-003</p>
                  <p className="text-sm text-gray-600">Mike Johnson • $320.00</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Delivered
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Wines</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">Château Margaux 2018</p>
                  <p className="text-sm text-gray-600">156 reviews • $850.00</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">4.8★</p>
                  <p className="text-xs text-gray-600">Featured</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">Dom Pérignon 2012</p>
                  <p className="text-sm text-gray-600">89 reviews • $220.00</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">4.6★</p>
                  <p className="text-xs text-gray-600">In Stock</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">Opus One 2019</p>
                  <p className="text-sm text-gray-600">203 reviews • $425.00</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">4.7★</p>
                  <p className="text-xs text-gray-600">Featured</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}