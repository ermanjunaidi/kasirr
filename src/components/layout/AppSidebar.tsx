"use client";

import * as React from "react";
import {
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  Receipt,
  Warehouse,
  Tag,
  LayoutDashboard,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";

const navItems = [
  {
    title: "Kasir",
    value: "pos",
    icon: ShoppingCart,
    color: "emerald",
  },
  {
    title: "Produk",
    value: "products",
    icon: Package,
    color: "blue",
  },
  {
    title: "Pelanggan",
    value: "customers",
    icon: Users,
    color: "purple",
  },
  {
    title: "Stok",
    value: "stock",
    icon: Warehouse,
    color: "orange",
  },
  {
    title: "Laporan",
    value: "transactions",
    icon: Receipt,
    color: "rose",
  },
  {
    title: "Diskon",
    value: "discounts",
    icon: Tag,
    color: "amber",
  },
  {
    title: "Pengguna",
    value: "users",
    icon: Users,
    color: "cyan",
  },
  {
    title: "Pengaturan",
    value: "settings",
    icon: Settings,
    color: "slate",
  },
];

interface AppSidebarProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export function AppSidebar({ activeTab, onTabChange }: AppSidebarProps) {
  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-slate-200 dark:border-slate-800"
    >
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              ZPOS
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Sistem Kasir Pintar
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu Utama
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-2">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.value}>
                  <SidebarMenuButton
                    onClick={() => onTabChange(item.value)}
                    isActive={activeTab === item.value}
                    tooltip={item.title}
                    className={`
                      flex items-center gap-3 px-3 py-2.5 transition-all duration-200 rounded-lg group
                      ${
                        activeTab === item.value
                          ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                      }
                    `}
                  >
                    <item.icon
                      className={`h-5 w-5 transition-colors ${
                        activeTab === item.value
                          ? `text-${item.color}-600`
                          : "group-hover:text-slate-900 dark:group-hover:text-white"
                      }`}
                    />
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.title}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 group-data-[collapsible=icon]:hidden">
          <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
            <Users className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-900 dark:text-white">
              Admin
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Owner
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
