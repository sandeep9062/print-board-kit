import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Package
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useGetOrdersQuery } from '@/app/features/orders/ordersApi';

export function StatsCards() {
  const { data: orders = [] } = useGetOrdersQuery();

  const totalRevenue = orders
    .filter(o => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + Number(o.totalAmount), 0);

  const totalOrders = orders.length;
  const paidOrders = orders.filter(o => o.paymentStatus === 'Paid').length;
  const premiumOrders = orders.filter(o => o.material === 'Premium').length;

  const stats = [
    {
      label: 'Total Revenue',
      value: `₹${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive' as const,
    },
    {
      label: 'Total Orders',
      value: totalOrders.toString(),
      icon: ShoppingCart,
      change: '+8',
      changeType: 'positive' as const,
    },
    {
      label: 'Success Rate',
      value: totalOrders > 0 ? `${((paidOrders / totalOrders) * 100).toFixed(0)}%` : '0%',
      icon: TrendingUp,
      change: '+2.1%',
      changeType: 'positive' as const,
    },
    {
      label: 'Premium Orders',
      value: premiumOrders.toString(),
      icon: Package,
      change: totalOrders > 0 ? `${((premiumOrders / totalOrders) * 100).toFixed(0)}%` : '0%',
      changeType: 'neutral' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card border-border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="mt-3">
              <span className={`text-xs font-medium ${
                stat.changeType === 'positive' ? 'text-success' : 'text-muted-foreground'
              }`}>
                {stat.change}
              </span>
              <span className="text-xs text-muted-foreground ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
