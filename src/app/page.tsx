"use client";

import { Navigation } from "@/components/layout/navigation";
import { ProductHeader } from "@/components/product/product-header";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { SubscriptionSelector } from "@/components/product/subscription-selector";
import { LocationSelector } from "@/components/product/location-selector";
import { OrderSummary } from "@/components/order/order-summary";
import { useProxyConfiguration } from "@/hooks";
import { generateOrderSummary } from "@/utils";

export default function Home() {
  const { config, updateQuantity, updateCycle, updateLocation, isValid } =
    useProxyConfiguration();

  const orderSummary = generateOrderSummary(config);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      <Navigation />
      <div className="flex-1 flex flex-col lg:flex-row min-w-0 pt-16 lg:pt-0">
        <div className="flex-1 overflow-y-auto order-1 lg:order-0">
          <div className="bg-gray-50 p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto lg:mx-0">
            <ProductHeader />

            <div className="space-y-6">
              <QuantitySelector
                value={config.quantity}
                onChange={updateQuantity}
              />

              <SubscriptionSelector
                value={config.cycle}
                onChange={updateCycle}
              />

              <LocationSelector
                value={config.location}
                onChange={updateLocation}
              />
            </div>
          </div>
        </div>

        <div className="order-2 lg:order-0">
          <OrderSummary order={orderSummary} />
        </div>
      </div>
    </div>
  );
}
