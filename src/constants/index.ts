import { Location, BundleDiscount, NavigationItem, User } from "@/types";

export const BUNDLE_DISCOUNTS: BundleDiscount[] = [
  { range: "10-24", pricePerIP: 3.0, minQuantity: 10, maxQuantity: 24 },
  { range: "25-49", pricePerIP: 2.75, minQuantity: 25, maxQuantity: 49 },
  { range: "50-99", pricePerIP: 2.5, minQuantity: 50, maxQuantity: 99 },
  {
    range: "100+",
    pricePerIP: 2.25,
    minQuantity: 100,
    maxQuantity: Infinity,
  },
];

export const SUBSCRIPTION_CYCLES = {
  "1 month": { months: 1, discount: 0 },
  "3 months": { months: 3, discount: 0 },
  "12 months": { months: 12, discount: 0.2 },
} as const;

export const LOCATIONS: Location[] = [
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "DE", name: "Germany", flag: "🇩🇪" },
  { code: "FR", name: "France", flag: "🇫🇷" },
];

export const SLIDER_CONFIG = {
  min: 10,
  max: 1000,
  step: 10,
  defaultValue: 100,
  marks: [10, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000],
} as const;

export const PRODUCT_INFO = {
  name: "Datacenter Proxies",
  description:
    "High-speed, reliable proxies sourced from data centers, ideal for managing high-volume, concurrent requests.",
  features: ["3-day Trial", "Customer Success Manager"],
} as const;

export const CURRENT_USER: User = {
  name: "Henry Smith",
  email: "henry.smith@gmail.com",
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "layoutDashboard",
  },
  {
    id: "system-overview",
    label: "SYSTEM OVERVIEW",
    children: [
      { id: "observability", label: "Observability Overview", icon: "eye" },
      {
        id: "live-logs",
        label: "Live Log Monitor",
        badge: 1,
        icon: "chartBar",
      },
    ],
  },
  {
    id: "my-services",
    label: "MY SERVICES",
    children: [
      { id: "summary", label: "Summary", icon: "squareCheck" },
      { id: "proxy-list", label: "Proxy List", icon: "clipboardList" },
      { id: "user-settings", label: "User Settings", icon: "users" },
      {
        id: "all-products",
        label: "All Products",
        isActive: true,
        icon: "basket",
      },
    ],
  },
  {
    id: "developer",
    label: "DEVELOPER SECTION",
    children: [
      { id: "api-keys", label: "API Keys", icon: "key" },
      { id: "api-requests", label: "API Requests", icon: "code" },
    ],
  },
  {
    id: "affiliate",
    label: "AFFILIATE PROGRAMS",
    children: [
      { id: "resellers", label: "Resellers Statistics", icon: "coin" },
      { id: "affiliate-program", label: "Affiliate Program", icon: "userPlus" },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    icon: "receipt",
  },
  {
    id: "help",
    label: "Help",
    icon: "helpCircle",
  },
];
