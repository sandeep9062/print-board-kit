"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Package, 
  ClipboardList, 
  Boxes, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const navItems = [
  { path: '/', label: 'Orders', icon: ClipboardList },
  { path: '/kit-management', label: 'Kit Management', icon: Package },
  { path: '/add-on-inventory', label: 'Add-on Inventory', icon: Boxes },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-screen bg-white text-gray-900 flex flex-col transition-all duration-300 border-r border-gray-200",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="p-4 flex items-center justify-between border-b border-gray-200">
        {!collapsed && (
          <div className="flex items-center gap-2">

            <span className="font-semibold text-lg">Signkits</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-900 hover:bg-gray-100 hover:text-gray-900"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                isActive
                  ? "bg-blue-100 text-blue-900"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className={cn("p-4 border-t border-gray-200", collapsed && "px-2")}>
        {!collapsed ? (
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Admin Dashboard</p>
            <p className="text-sm font-medium">v1.0.0</p>
          </div>
        ) : (
          <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-xs font-bold">1.0</span>
          </div>
        )}
      </div>
    </aside>
  );
}
