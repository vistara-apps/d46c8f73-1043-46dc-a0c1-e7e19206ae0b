export interface User {
  id: string;
  farcasterId: string;
  custodyAddress: string;
  email?: string;
  subscriptionStatus: 'none' | 'active' | 'paused' | 'cancelled';
  preferences: Record<string, any>;
  paymentMethodId?: string;
  displayName?: string;
  pfpUrl?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  startDate: Date;
  endDate?: Date;
  status: 'active' | 'paused' | 'cancelled';
  recurrence: 'monthly' | 'quarterly' | 'yearly';
  nextBillingDate: Date;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  niche: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  supplierId: string;
  niche: string;
  price?: number;
  rating?: number;
}

export interface BoxItem {
  id: string;
  subscriptionId: string;
  productId: string;
  quantity: number;
}

export interface Supplier {
  id: string;
  name: string;
  contactInfo: string;
  productQualityScore: number;
}

export type SubscriptionStatus = 'none' | 'active' | 'paused' | 'cancelled';
export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type CardVariant = 'default' | 'elevated';
export type AvatarSize = 'small' | 'large';
