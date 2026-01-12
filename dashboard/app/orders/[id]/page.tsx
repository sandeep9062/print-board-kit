"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetOrderQuery } from "@/app/features/orders/ordersApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Calendar,
  Package,
  Layers,
  DoorOpen,
  CreditCard,
  Smartphone,
  CheckCircle,
  XCircle,
  Clock,
  Package2,
  ShoppingCart,
} from "lucide-react";
import { format } from "date-fns";

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const { data: order, isLoading, error } = useGetOrderQuery(orderId);




  
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="text-muted-foreground">Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto bg-destructive/10 rounded-full flex items-center justify-center">
              <XCircle className="w-8 h-8 text-destructive" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-destructive mb-2">
                Order Not Found
              </h2>
              <p className="text-muted-foreground max-w-md">
                We couldn't find the order you're looking for. It may have been deleted or you may not have permission to view it.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
            <Button onClick={() => router.push('/orders')}>
              View All Orders
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Paid":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "Pending":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "Failed":
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-8 mb-8 border shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" onClick={() => router.back()} className="shadow-sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Orders
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Order Details
              </h1>
              <p className="text-muted-foreground text-lg mt-2">Order ID: <span className="font-mono font-semibold">{order.orderId}</span></p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">
                  ₹{Number(order.totalAmount || 0).toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">Total Amount</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                {getStatusIcon(order.paymentStatus)}
              </div>
            </div>
          </div>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Order Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Status Card */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-primary">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
              <CardTitle className="flex items-center gap-2">
                {getStatusIcon(order.paymentStatus)}
                Order Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <Badge
                    variant={getStatusVariant(order.paymentStatus) as any}
                    className="text-sm px-3 py-1 shadow-sm"
                  >
                    {order.paymentStatus}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-1">
                    Total Amount: <span className="font-semibold text-primary">₹{Number(order.totalAmount || 0).toFixed(2)}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">
                    Payment Method
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    {order.paymentMethod === "Razorpay" ? (
                      <CreditCard className="w-4 h-4 text-primary" />
                    ) : (
                      <Smartphone className="w-4 h-4 text-success" />
                    )}
                    <span className="font-medium">{order.paymentMethod}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer Information */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-blue-500">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-transparent">
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-muted/30 rounded-lg p-4">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Name
                  </label>
                  <p className="font-semibold text-lg mt-1">{order.customerName}</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email
                  </label>
                  <p className="font-medium mt-1">{order.email}</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone
                  </label>
                  <p className="font-medium mt-1">{order.phone || "Not provided"}</p>
                </div>
                <div className="bg-muted/30 rounded-lg p-4">
                  <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Order Date
                  </label>
                  <p className="font-medium mt-1">{format(new Date(order.createdAt), "PPP")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-green-500">
            <CardHeader className="bg-gradient-to-r from-green-50 to-transparent">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              {order.address || order.city || order.pincode ? (
                <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                  {order.address && <p className="font-medium text-lg">{order.address}</p>}
                  {(order.city || order.pincode) && (
                    <p className="text-muted-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {[order.city, order.pincode].filter(Boolean).join(", ")}
                    </p>
                  )}
                </div>
              ) : (
                <div className="bg-muted/30 rounded-lg p-4 text-center">
                  <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    No shipping address provided
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Items - Detailed cart information */}
          {(order as any).order_data?.cart &&
            (order as any).order_data.cart.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Order Items Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {(order as any).order_data.cart.map(
                      (item: any, index: number) => (
                        <div
                          key={index}
                          className="border rounded-lg p-6 bg-muted/30"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                              <div>
                                <label className="text-sm font-medium text-muted-foreground">
                                  Kit Category
                                </label>
                                <p className="font-medium text-lg">
                                  {item.kitId || "Custom Kit"}
                                </p>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-muted-foreground">
                                  Material Type
                                </label>
                                <Badge
                                  variant={
                                    item.materialId === "premium"
                                      ? "default"
                                      : item.materialId === "standard"
                                      ? "secondary"
                                      : "outline"
                                  }
                                  className="mt-1"
                                >
                                  {item.materialId === "premium"
                                    ? "Premium"
                                    : item.materialId === "standard"
                                    ? "Standard"
                                    : item.materialId === "sticker"
                                    ? "Sticker"
                                    : item.materialId}
                                </Badge>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-muted-foreground">
                                  Quantity
                                </label>
                                <p className="font-medium">
                                  {item.quantity || 1}{" "}
                                  {item.quantity === 1 ? "kit" : "kits"}
                                </p>
                              </div>
                            </div>
                            <div className="space-y-3">
                              {item.signQuantities &&
                                Object.keys(item.signQuantities).length > 0 && (
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      Selected Signs & Quantities
                                    </label>
                                    <div className="space-y-2 mt-2">
                                      {Object.entries(item.signQuantities).map(
                                        ([signName, quantity]: [
                                          string,
                                          any
                                        ]) => (
                                          <div
                                            key={signName}
                                            className="flex items-center justify-between bg-background/50 p-3 rounded-lg border"
                                          >
                                            <div className="flex items-center gap-3">
                                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                                <span className="text-xs font-bold text-primary">
                                                  📋
                                                </span>
                                              </div>
                                              <div>
                                                <span className="font-medium text-sm">
                                                  {signName}
                                                </span>
                                                <p className="text-xs text-muted-foreground">
                                                  Sign
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                              <span className="text-xs text-muted-foreground">
                                                Quantity:
                                              </span>
                                              <Badge
                                                variant="secondary"
                                                className="font-bold text-sm px-3 py-1"
                                              >
                                                {quantity}
                                              </Badge>
                                            </div>
                                          </div>
                                        )
                                      )}
                                    </div>
                                    <div className="mt-3 pt-3 border-t bg-primary/5 rounded-lg p-3">
                                      <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="flex items-center justify-between">
                                          <span className="font-medium">
                                            Total Signs:
                                          </span>
                                          <Badge
                                            variant="default"
                                            className="font-bold bg-primary"
                                          >
                                            {Object.values(
                                              item.signQuantities
                                            ).reduce(
                                              (total: number, qty: any) =>
                                                total + qty,
                                              0
                                            )}
                                          </Badge>
                                        </div>
                                        <div className="flex items-center justify-between">
                                          <span className="font-medium">
                                            Unique Signs:
                                          </span>
                                          <Badge
                                            variant="outline"
                                            className="font-bold"
                                          >
                                            {
                                              Object.keys(item.signQuantities)
                                                .length
                                            }
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}

                              {(!item.signQuantities ||
                                Object.keys(item.signQuantities).length ===
                                  0) && (
                                <div className="text-center py-4 text-muted-foreground">
                                  <p className="text-sm">
                                    No signs selected for this kit
                                  </p>
                                </div>
                              )}
                              {item.addOnQuantities &&
                                Object.keys(item.addOnQuantities).length >
                                  0 && (
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      Add-on Quantities
                                    </label>
                                    <div className="space-y-2 mt-2">
                                      {Object.entries(item.addOnQuantities).map(
                                        ([addonId, quantity]: [
                                          string,
                                          any
                                        ]) => (
                                          <div
                                            key={addonId}
                                            className="flex items-center justify-between bg-background/50 p-2 rounded"
                                          >
                                            <span className="text-sm font-medium">
                                              Add-on {addonId}
                                            </span>
                                            <div className="flex items-center gap-2">
                                              <span className="text-xs text-muted-foreground">
                                                Qty:
                                              </span>
                                              <Badge
                                                variant="outline"
                                                className="font-semibold bg-primary/10 text-primary border-primary/20"
                                              >
                                                ×{quantity}
                                              </Badge>
                                            </div>
                                          </div>
                                        )
                                      )}
                                    </div>
                                    <div className="mt-2 pt-2 border-t">
                                      <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">
                                          Total Add-ons:
                                        </span>
                                        <Badge
                                          variant="default"
                                          className="font-bold bg-primary"
                                        >
                                          {Object.values(
                                            item.addOnQuantities
                                          ).reduce(
                                            (total: number, qty: any) =>
                                              total + qty,
                                            0
                                          )}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                )}
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  {/* Order Quantities Summary */}
                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-semibold mb-3 text-center">
                      Order Quantities Summary
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-primary/5 rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {(order as any).order_data.cart.reduce(
                            (total: number, item: any) =>
                              total + (item.quantity || 1),
                            0
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Total Kits
                        </div>
                      </div>
                      <div className="text-center p-3 bg-blue-500/5 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {(order as any).order_data.cart.reduce(
                            (total: number, item: any) =>
                              total +
                              (Object.values(item.signQuantities || {}).reduce(
                                (signTotal: number, qty: any) =>
                                  signTotal + qty,
                                0
                              ) || 0),
                            0
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Total Signs
                        </div>
                      </div>
                      <div className="text-center p-3 bg-green-500/5 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {(order as any).order_data.cart.reduce(
                            (total: number, item: any) =>
                              total +
                              (Object.values(item.addOnQuantities || {}).reduce(
                                (addonTotal: number, qty: any) =>
                                  addonTotal + qty,
                                0
                              ) || 0),
                            0
                          )}
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Total Value
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

          {/* Payment Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Payment Method
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    {order.paymentMethod === "Razorpay" ? (
                      <CreditCard className="w-4 h-4 text-primary" />
                    ) : (
                      <Smartphone className="w-4 h-4 text-success" />
                    )}
                    <span className="font-medium">{order.paymentMethod}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Payment Status
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    {getStatusIcon(order.paymentStatus)}
                    <span className="font-medium">{order.paymentStatus}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Total Amount
                  </label>
                  <p className="font-semibold text-lg text-primary">
                    ₹{Number(order.totalAmount || 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Order Created
                  </label>
                  <p className="font-medium">
                    {format(new Date(order.createdAt), "PPP")}
                  </p>
                </div>
              </div>

              {/* Razorpay Details if available */}
              {(order as any).razorpay_order_id && (
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">
                    Razorpay Transaction Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">
                        Razorpay Order ID
                      </label>
                      <p className="font-mono text-sm">
                        {(order as any).razorpay_order_id}
                      </p>
                    </div>
                    {(order as any).razorpay_payment_id && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">
                          Razorpay Payment ID
                        </label>
                        <p className="font-mono text-sm">
                          {(order as any).razorpay_payment_id}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Data Raw View */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Complete Order Data
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4">
                <details className="cursor-pointer">
                  <summary className="font-medium mb-2">
                    View Raw Order Data (JSON)
                  </summary>
                  <pre className="text-xs bg-background p-3 rounded border overflow-x-auto">
                    {JSON.stringify(order, null, 2)}
                  </pre>
                </details>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Order Summary */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-purple-500">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-transparent">
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-600" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">

              {/* Add-ons */}
              {order.addons && order.addons.length > 0 && (
                <div className="bg-muted/20 rounded-lg p-4">
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Package2 className="w-4 h-4 text-primary" />
                    Add-ons
                  </h4>
                  <div className="space-y-2">
                    {order.addons.map((addon, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-sm bg-background/50 p-2 rounded"
                      >
                        <span>{addon.name}</span>
                        <Badge variant="outline" className="text-xs shadow-sm">
                          ×{addon.quantity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t bg-primary/5 rounded flex items-center justify-between text-sm">
                    <span className="font-medium">Total Add-ons:</span>
                    <Badge variant="default" className="font-bold bg-primary shadow-sm">
                      {(order.addons?.reduce(
                        (total: number, addon: any) =>
                          total + (addon.quantity || 0),
                        0
                      ) || 0) +
                        ((order as any).order_data?.cart?.reduce(
                          (total: number, item: any) =>
                            total +
                            (Object.values(item.addOnQuantities || {}).reduce(
                              (addonTotal: number, qty: any) =>
                                addonTotal + qty,
                              0
                            ) || 0),
                          0
                        ) || 0)}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Order Bumps */}
              {order.orderBumps &&
                (order.orderBumps.heavyDutyTape ||
                  order.orderBumps.extraDoorHangers) && (
                  <div className="bg-muted/20 rounded-lg p-4">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-orange-600" />
                      Order Bumps
                    </h4>
                    <div className="space-y-2">
                      {order.orderBumps.heavyDutyTape && (
                        <div className="flex items-center gap-2 text-sm bg-background/50 p-2 rounded">
                          <Layers className="w-3 h-3 text-orange-600" />
                          <span>Heavy Duty Tape</span>
                        </div>
                      )}
                      {order.orderBumps.extraDoorHangers && (
                        <div className="flex items-center gap-2 text-sm bg-background/50 p-2 rounded">
                          <DoorOpen className="w-3 h-3 text-orange-600" />
                          <span>Extra Door Hangers</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              <Separator />

              <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4 border-2 border-primary/20">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">Total Amount</span>
                  <span className="text-2xl font-bold text-primary">₹{Number(order.totalAmount || 0).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Metadata */}
          <Card>
            <CardHeader>
              <CardTitle>Order Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-mono">{order.orderId}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Database ID</span>
                <span className="font-mono">#{order.id}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Created</span>
                <span>
                  {format(new Date(order.createdAt), "MMM dd, yyyy HH:mm")}
                </span>
              </div>
              {(order as any).updated_at && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span>
                    {format(
                      new Date((order as any).updated_at),
                      "MMM dd, yyyy HH:mm"
                    )}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Timeline/Status History */}
          <Card>
            <CardHeader>
              <CardTitle>Order Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Order Created</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(order.createdAt), "PPP")}
                    </p>
                  </div>
                </div>

                {order.paymentStatus === "Paid" && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Payment Completed</p>
                      <p className="text-xs text-muted-foreground">
                        Order confirmed and payment processed successfully
                      </p>
                    </div>
                  </div>
                )}

                {order.paymentStatus === "Pending" && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Payment Pending</p>
                      <p className="text-xs text-muted-foreground">
                        Awaiting payment completion
                      </p>
                    </div>
                  </div>
                )}

                {order.paymentStatus === "Failed" && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Payment Failed</p>
                      <p className="text-xs text-muted-foreground">
                        Payment could not be processed
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Technical Details */}
          {(order as any).order_data && (
            <Card>
              <CardHeader>
                <CardTitle>Technical Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Order Data Version
                  </label>
                  <p className="text-sm">
                    Contains cart, add-ons, and shipping information
                  </p>
                </div>

                {(order as any).order_data.orderPlacedAt && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Order Placed At
                    </label>
                    <p className="text-sm font-mono">
                      {new Date(
                        (order as any).order_data.orderPlacedAt
                      ).toLocaleString()}
                    </p>
                  </div>
                )}

                {(order as any).order_data.shipping && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Shipping Info Stored
                    </label>
                    <p className="text-sm">
                      Address and location details saved
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
