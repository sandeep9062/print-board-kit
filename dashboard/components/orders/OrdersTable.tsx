"use client";

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Filter,
  CreditCard,
  Smartphone,
  Package,
  Layers,
  DoorOpen
} from 'lucide-react';
import { useGetOrdersQuery } from '@/app/features/orders/ordersApi';
import { Order } from '@/app/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export function OrdersTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const { data: orders = [], isLoading, error } = useGetOrdersQuery();

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || order.paymentStatus === statusFilter;
    const matchesCategory = categoryFilter === 'all' || order.selectedCategory === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'success';
      case 'Pending':
        return 'warning';
      case 'Failed':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const uniqueCategories = [...new Set(orders.map((o) => o.selectedCategory))];

  if (isLoading) {
    return <div className="text-center py-8">Loading orders...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-destructive">Error loading orders</div>;
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Paid">Paid</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Failed">Failed</SelectItem>
          </SelectContent>
        </Select>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[150px]">
            <Package className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {uniqueCategories.map((category) => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="border rounded-lg bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold">Order ID</TableHead>
              <TableHead className="font-semibold">Customer</TableHead>
              <TableHead className="font-semibold">Category</TableHead>
              <TableHead className="font-semibold">Material</TableHead>
              <TableHead className="font-semibold">Size</TableHead>
              <TableHead className="font-semibold">Add-ons</TableHead>
              <TableHead className="font-semibold">Bumps</TableHead>
              <TableHead className="font-semibold">Payment</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm font-medium">
                  {order.orderId}
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">{order.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-medium">
                    {order.selectedCategory}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant={order.material === 'Premium' ? 'default' : 'secondary'}
                    className={order.material === 'Premium' ? 'bg-primary' : ''}
                  >
                    {order.material}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="font-mono font-medium">{order.size}</span>
                </TableCell>
                <TableCell>
                  {order.addons.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {order.addons.map((addon, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {addon.name} ×{addon.quantity}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-muted-foreground text-sm">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {order.orderBumps.heavyDutyTape && (
                      <Badge className="bg-warning text-warning-foreground">
                        <Layers className="w-3 h-3 mr-1" />
                        Tape
                      </Badge>
                    )}
                    {order.orderBumps.extraDoorHangers && (
                      <Badge className="bg-chart-4 text-primary-foreground">
                        <DoorOpen className="w-3 h-3 mr-1" />
                        Hangers
                      </Badge>
                    )}
                    {!order.orderBumps.heavyDutyTape && !order.orderBumps.extraDoorHangers && (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    {order.paymentMethod === 'Stripe' ? (
                      <CreditCard className="w-4 h-4 text-primary" />
                    ) : (
                      <Smartphone className="w-4 h-4 text-success" />
                    )}
                    <span className="text-sm">{order.paymentMethod}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(order.paymentStatus) as any}>
                    {order.paymentStatus}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-semibold">
                  ₹{order.totalAmount.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>Showing {filteredOrders.length} of {orders.length} orders</p>
        <p>
          Total: <span className="font-semibold text-foreground">
            ₹{filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2)}
          </span>
        </p>
      </div>
    </div>
  );
}
