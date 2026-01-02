export interface Sign {
  id: number;
  category_id: string;
  sign_text: string;
  size: string;
  base_price: number;
  premium_surcharge: number;
  media: { type: string; url: string }[];
  is_active: boolean;
}

export interface Category {
  id: string;
  name: string;
  industry: string;
  basePrice: number;
  premiumSurcharge: number;
  signs: Sign[];
  media: { type: string; url: string }[];
  isActive: boolean;
}

export interface CartItem {
  cartId: string; // Unique ID for this specific selection
  categoryId: string;
  categoryName: string;
  size: { id: string; name: string; price: number };
  material: { id: string; name: string; multiplier: number };
  selectedSigns: string[];
  addOns: { id: string; name: string; price: number }[];
  totalPrice: number;
}

export interface Order {
  id: string;
  orderId: string;
  customerName: string;
  email: string;
  selectedCategory: string;
  material: 'Standard' | 'Premium';
  size: 'S' | 'M' | 'L' | 'XL';
  addons: { name: string; quantity: number }[];
  orderBumps: { heavyDutyTape: boolean; extraDoorHangers: boolean };
  paymentMethod: 'Stripe' | 'UPI';
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  totalAmount: number;
  createdAt: string;
}

export interface Addon {
  id: number;
  name: string;
  price: number;
  stock: number;
  type: 'universal' | 'bump';
  stockStatus: 'in_stock' | 'medium' | 'low_stock';
  isActive: boolean;
  media: { type: string; url: string }[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AnalyticsData {
  categorySales: { name: string; sales: number }[];
  sizeDemand: { size: string; views: number; selections: number }[];
  revenueByMonth: { month: string; revenue: number }[];
  paymentMethods: { method: string; count: number; percentage: number }[];
}

export interface DashboardStats {
  totalRevenue: number;
  ordersToday: number;
  activeCategories: number;
  totalCustomers: number;
}
