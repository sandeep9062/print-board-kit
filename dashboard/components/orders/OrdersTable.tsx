"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  CreditCard,
  Smartphone,
  Package,
  Layers,
  DoorOpen,
  Phone,
  MapPin,
  Calendar,
  Trash2,
} from "lucide-react";
import {
  useGetOrdersQuery,
  useDeleteOrderMutation,
  useUpdateOrderMutation,
} from "@/app/features/orders/ordersApi";
import { Order } from "@/app/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

export function OrdersTable() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>("all");
  const { data: orders = [], isLoading, error } = useGetOrdersQuery();


  //console.log(orders,"check-orders")

  
  const [deleteOrder] = useDeleteOrderMutation();
  const [updateOrder] = useUpdateOrderMutation();

  // Log data from backend to confirm it's coming from backend only
  console.log("Orders data from backend:", orders);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.phone &&
        order.phone.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.address &&
        order.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.city &&
        order.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.pincode &&
        order.pincode.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === "all" || order.orderStatus === statusFilter;

    const matchesPaymentStatus =
      paymentStatusFilter === "all" || order.paymentStatus === paymentStatusFilter;

    return matchesSearch && matchesStatus && matchesPaymentStatus;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Paid":
        return "success";
      case "Pending":
        return "warning";
      case "Failed":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      console.log("Updating order status:", orderId, newStatus);
      const orderToUpdate = orders.find((o) => o.id === orderId);
      if (orderToUpdate) {
        const result = await updateOrder({
          ...orderToUpdate,
          orderStatus: newStatus as
            | "Pending"
            | "In-Progress"
            | "Shipped"
            | "Delivered",
        });
        console.log("Update result:", result);
      } else {
        console.error("Order not found:", orderId);
      }
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Loading orders...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8 text-destructive">
        Error loading orders
      </div>
    );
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
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="In-Progress">In-Progress</SelectItem>
            <SelectItem value="Shipped">Shipped</SelectItem>
            <SelectItem value="Delivered">Delivered</SelectItem>
          </SelectContent>
        </Select>

        <Select value={paymentStatusFilter} onValueChange={setPaymentStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <CreditCard className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Payment Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Payments</SelectItem>
            <SelectItem value="Paid">Paid</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Failed">Failed</SelectItem>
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
              <TableHead className="font-semibold">Contact</TableHead>
              <TableHead className="font-semibold">Shipping</TableHead>
              <TableHead className="font-semibold">Date</TableHead>
              <TableHead className="font-semibold">Add-ons</TableHead>
              <TableHead className="font-semibold">Bumps</TableHead>
              <TableHead className="font-semibold">Payment Method</TableHead>
              <TableHead className="font-semibold">Payment Status</TableHead>
              <TableHead className="font-semibold">Order Status</TableHead>
              <TableHead className="font-semibold text-right">Amount</TableHead>
              <TableHead className="font-semibold text-center">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow
                key={order.id}
                className="hover:bg-muted/30 cursor-pointer"
                onClick={() => router.push(`/orders/${order.id}`)}
              >
                <TableCell className="font-mono text-sm font-medium">
                  {order.orderId}
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.email}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm">{order.phone || "—"}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3 h-3 text-muted-foreground mt-0.5" />
                    <div className="text-xs">
                      {order.address && <p>{order.address}</p>}
                      {(order.city || order.pincode) && (
                        <p className="text-muted-foreground">
                          {[order.city, order.pincode]
                            .filter(Boolean)
                            .join(", ")}
                        </p>
                      )}
                      {!order.address && !order.city && !order.pincode && "—"}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm">
                      {format(new Date(order.createdAt), "MMM dd, yyyy")}
                    </span>
                  </div>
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
                    {!order.orderBumps.heavyDutyTape &&
                      !order.orderBumps.extraDoorHangers && (
                        <span className="text-muted-foreground text-sm">—</span>
                      )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    {order.paymentMethod === "Razorpay" ? (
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
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Select
                    value={order.orderStatus}
                    onValueChange={(value) =>
                      handleStatusChange(order.id, value)
                    }
                  >
                    <SelectTrigger className="w-30 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="In-Progress">In-Progress</SelectItem>
                      <SelectItem value="Shipped">Shipped</SelectItem>
                      <SelectItem value="Delivered">Delivered</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right font-semibold">
                  ₹{Number(order.totalAmount || 0).toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        confirm(
                          `Are you sure you want to delete order ${order.orderId}? This action cannot be undone.`
                        )
                      ) {
                        deleteOrder(order.id.toString());
                      }
                    }}
                    className="h-8 w-8 p-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Summary */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>
          Showing {filteredOrders.length} of {orders.length} orders
        </p>
        <p>
          Total:{" "}
          <span className="font-semibold text-foreground">
            ₹
            {filteredOrders
              .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0)
              .toFixed(2)}
          </span>
        </p>
      </div>
    </div>
  );
}
