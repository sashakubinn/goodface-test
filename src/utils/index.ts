import {
  ProxyConfiguration,
  SubscriptionCycle,
  BundleDiscount,
  OrderSummary,
} from "@/types";
import { BUNDLE_DISCOUNTS, SUBSCRIPTION_CYCLES } from "@/constants";

export const calculatePricePerIP = (quantity: number): number => {
  const discount = BUNDLE_DISCOUNTS.find(
    (discount) =>
      quantity >= discount.minQuantity && quantity <= discount.maxQuantity
  );
  return (
    discount?.pricePerIP ??
    BUNDLE_DISCOUNTS[BUNDLE_DISCOUNTS.length - 1].pricePerIP
  );
};

export const calculateTotal = (config: ProxyConfiguration): number => {
  const { quantity, cycle } = config;
  const pricePerIP = calculatePricePerIP(quantity);
  const cycleConfig = SUBSCRIPTION_CYCLES[cycle];
  const baseTotal = quantity * pricePerIP * cycleConfig.months;
  return baseTotal * (1 - cycleConfig.discount);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
};

export const getBundleDiscount = (quantity: number): BundleDiscount | null => {
  return (
    BUNDLE_DISCOUNTS.find(
      (discount) =>
        quantity >= discount.minQuantity && quantity <= discount.maxQuantity
    ) ?? null
  );
};

export const validateConfiguration = (
  config: Partial<ProxyConfiguration>
): string[] => {
  const errors: string[] = [];

  if (!config.quantity || config.quantity < 10) {
    errors.push("Quantity must be at least 10 IPs");
  }

  if (!config.quantity || config.quantity > 1000) {
    errors.push("Quantity cannot exceed 1000 IPs");
  }

  if (!config.cycle) {
    errors.push("Please select a subscription cycle");
  }

  if (!config.location) {
    errors.push("Please select a location");
  }

  return errors;
};

export const generateOrderSummary = (config: ProxyConfiguration) => {
  const pricePerIP = calculatePricePerIP(config.quantity);
  const total = calculateTotal(config);

  return {
    product: "Datacenter Proxies",
    quantity: config.quantity,
    location: config.location,
    cycle: config.cycle,
    pricePerIP,
    total,
    features: ["3-day Trial", "Customer Success Manager"],
  };
};

export const orderSummary = (order: OrderSummary) => [
  { label: "Quantity of IP", value: `${order.quantity} IPs` },
  {
    label: "Location",
    value: `${order.location.flag} ${order.location.name}`,
  },
  { label: "Price per IP", value: formatCurrency(order.pricePerIP) },
  { label: "Subscription period", value: order.cycle },
];
