export interface Sign {
  id: number;
  category_id: string;
  sign_text: string;
}

export interface Category {
  id: string;
  name: string;
  industry: string;
  basePrice: number;
  premiumSurcharge: number;
  signs: string[];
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
  price: string;
  stock: number;
  type: 'universal' | 'bump';
  stockStatus: 'in_stock' | 'medium' | 'low_stock';
  isActive: boolean;
  media: { type: string; url: string }[];
  createdAt?: string;
  updatedAt?: string;
}
