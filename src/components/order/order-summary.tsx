import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FeatureList } from "@/components/ui/feature-list";
import { Badge } from "@/components/ui/badge";
import { Server, MessageCircle } from "lucide-react";
import { OrderSummary as OrderSummaryType } from "@/types";
import { formatCurrency, orderSummary } from "@/utils";
import { cn } from "@/lib/utils";

interface OrderSummaryProps {
  order: OrderSummaryType;
  onCheckout?: () => void;
  className?: string;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  order,
  onCheckout,
  className,
}) => {
  return (
    <div
      className={cn(
        "w-full lg:w-80 bg-white border-t lg:border-t-0 lg:border-l border-gray-200 h-full overflow-y-auto shrink-0",
        className
      )}
    >
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Order summary
        </h2>

        <div className="mb-6">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
              <Server className="w-4 h-4 text-blue-600" />
            </div>
            <span className="font-medium text-gray-900 text-sm">
              {order.product}
            </span>
          </div>

          <FeatureList features={order.features} className="ml-11" />
        </div>

        <div className="space-y-3 mb-6">
          {orderSummary(order).map(({ label, value }) => (
            <div key={label} className="flex justify-between text-sm">
              <span className="text-gray-600">{label}</span>
              <span className="text-gray-900 font-medium">{value}</span>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <div className="flex gap-2">
            <Input placeholder="Add discount code" className="flex-1" />
            <Button variant="gray" size="sm">
              Apply
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(order.total)}
            </span>
          </div>
        </div>

        <Button
          variant="purple"
          size="default"
          className="w-full mb-6"
          onClick={onCheckout}
        >
          Continue to checkout
        </Button>

        <div className="text-center">
          <p className="text-xs text-gray-600 mb-2">We accept</p>
          <div className="flex justify-center space-x-2">
            {["VISA", "MC", "AE", "D", "UP"].map((method) => (
              <Badge key={method} variant="info" size="sm">
                {method}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 right-6">
        <Button variant="green" size="icon" className="rounded-full shadow-lg">
          <MessageCircle className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};
