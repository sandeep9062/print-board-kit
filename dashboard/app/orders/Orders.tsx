"use client";

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { OrdersTable } from '@/components/orders/OrdersTable';
import { StatsCards } from '@/components/orders/StatsCards';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Orders() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Orders</h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage incoming orders from your sales funnel
            </p>
          </div>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <StatsCards />

        {/* Orders Table */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Order Feed</h2>
          <OrdersTable />
        </div>
      </div>
    </DashboardLayout>
  );
}
