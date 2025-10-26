// Types for the proxy configuration application
export interface ProxyConfiguration {
  quantity: number;
  cycle: SubscriptionCycle;
  location: Location;
}

export type SubscriptionCycle = "1 month" | "3 months" | "12 months";

export interface Location {
  code: string;
  name: string;
  flag: string;
}

export interface BundleDiscount {
  range: string;
  pricePerIP: number;
  minQuantity: number;
  maxQuantity: number;
}

export interface PricingTier {
  quantity: number;
  pricePerIP: number;
  discount: number;
}

export interface OrderSummary {
  product: string;
  quantity: number;
  location: Location;
  cycle: SubscriptionCycle;
  pricePerIP: number;
  total: number;
  features: string[];
}

export interface NavigationItem {
  id: string;
  label: string;
  icon?: string;
  badge?: number;
  isActive?: boolean;
  children?: NavigationItem[];
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}
