"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  Receipt,
  DollarSign,
  Warehouse,
  Tag,
} from "lucide-react";
import PointOfSale from "@/components/pos/PointOfSale";
import Products from "@/components/products/Products";
import Customers from "@/components/customers/Customers";
import Reports from "@/components/reports/Reports";
import StockManagement from "@/components/stock/StockManagement";
import UsersManagement from "@/components/users/UsersManagement";
import DiscountsManagement from "@/components/discounts/DiscountsManagement";
import SettingsPage from "@/components/settings/SettingsPage";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";

export default function POSPage() {
  const [activeTab, setActiveTab] = useState("pos");
  // Trigger recompile

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-900">
        <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <SidebarInset className="flex-1 overflow-auto">
          <div className="container mx-auto p-4 lg:p-6 lg:max-w-7xl">
            <header className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                  Sistem Kasir POS
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  Kelola bisnis Anda dengan mudah
                </p>
              </div>
              <div className="flex items-center gap-3">
                <SidebarTrigger className="lg:hidden" />
                <div className="hidden lg:block">
                  <SidebarTrigger />
                </div>
              </div>
            </header>

            <Tabs value={activeTab} className="space-y-4">
              {/* Hidden TabsList as we use Sidebar for navigation */}
              <div className="sr-only">
                <TabsList>
                  <TabsTrigger value="pos">Kasir</TabsTrigger>
                  <TabsTrigger value="products">Produk</TabsTrigger>
                  <TabsTrigger value="customers">Pelanggan</TabsTrigger>
                  <TabsTrigger value="stock">Stok</TabsTrigger>
                  <TabsTrigger value="transactions">Laporan</TabsTrigger>
                  <TabsTrigger value="discounts">Diskon</TabsTrigger>
                  <TabsTrigger value="users">Pengguna</TabsTrigger>
                  <TabsTrigger value="settings">Pengaturan</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent
                value="pos"
                className="space-y-4 focus-visible:outline-none"
              >
                <PointOfSale />
              </TabsContent>

              <TabsContent
                value="products"
                className="space-y-4 focus-visible:outline-none"
              >
                <Products />
              </TabsContent>

              <TabsContent
                value="customers"
                className="space-y-4 focus-visible:outline-none"
              >
                <Customers />
              </TabsContent>

              <TabsContent
                value="stock"
                className="space-y-4 focus-visible:outline-none"
              >
                <StockManagement />
              </TabsContent>

              <TabsContent
                value="transactions"
                className="space-y-4 focus-visible:outline-none"
              >
                <Reports />
              </TabsContent>

              <TabsContent
                value="discounts"
                className="space-y-4 focus-visible:outline-none"
              >
                <DiscountsManagement />
              </TabsContent>

              <TabsContent
                value="users"
                className="space-y-4 focus-visible:outline-none"
              >
                <UsersManagement />
              </TabsContent>

              <TabsContent
                value="settings"
                className="space-y-4 focus-visible:outline-none"
              >
                <SettingsPage />
              </TabsContent>
            </Tabs>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
